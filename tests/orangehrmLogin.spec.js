
const { test, expect } = require('@playwright/test');

const URL =
  'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

// Read valid credentials from environment variables
const username = process.env.ORANGEHRM_USERNAME;
const password = process.env.ORANGEHRM_PASSWORD;

test.describe('OrangeHRM Login Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });

  // TC_001: Verify login page
  test('TC_001 - Verify login page is displayed', async ({ page }) => {
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
  });

  // TC_002: Verify username field
  test('TC_002 - Verify username field', async ({ page }) => {
    await expect(page.locator('input[name="username"]'))
      .toBeVisible();
  });

  // TC_003: Verify password field is masked
  test('TC_003 - Verify password field', async ({ page }) => {
    const passwordField = page.locator('input[name="password"]');

    await expect(passwordField).toBeVisible();
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

  // TC_004: Verify Login button
  test('TC_004 - Verify Login button', async ({ page }) => {
    const loginButton = page.getByRole('button', { name: 'Login' });

    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();
  });

  // TC_005: Login with valid credentials
  test('TC_005 - Login with valid credentials', async ({ page }) => {
    test.skip(!username || !password, 'Set demo credentials first');

    await page.locator('input[name="username"]').fill(username);
    await page.locator('input[name="password"]').fill(password);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByText('Dashboard', { exact: true }).first())
      .toBeVisible();
  });

  // TC_006 to TC_008: Invalid credentials
  const invalidData = [
    { id: 'TC_006', user: 'WrongUser', pass: 'admin123' },
    { id: 'TC_007', user: 'Admin', pass: 'WrongPassword' },
    { id: 'TC_008', user: 'WrongUser', pass: 'WrongPassword' }
  ];

  for (const data of invalidData) {
    test(`${data.id} - Invalid login credentials`, async ({ page }) => {
      await page.locator('input[name="username"]').fill(data.user);
      await page.locator('input[name="password"]').fill(data.pass);

      await page.getByRole('button', { name: 'Login' }).click();

      await expect(page.getByText('Invalid credentials'))
        .toBeVisible();
    });
  }

  // TC_009: Both fields empty
  test('TC_009 - Verify mandatory field validation', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();

    const errors = page.locator('.oxd-input-field-error-message');

    await expect(errors).toHaveCount(2);
    await expect(errors.nth(0)).toHaveText('Required');
    await expect(errors.nth(1)).toHaveText('Required');
  });

  // TC_010: Username empty
  test('TC_010 - Verify username mandatory validation', async ({ page }) => {
    await page.locator('input[name="password"]').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.locator('.oxd-input-field-error-message').first()
    ).toHaveText('Required');
  });

  // TC_011: Password empty
  test('TC_011 - Verify password mandatory validation', async ({ page }) => {
    await page.locator('input[name="username"]').fill('Admin');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.locator('.oxd-input-field-error-message').first()
    ).toHaveText('Required');
  });

});
