import { test, expect } from '@playwright/test';

const valid = {
    username:'newuser1',
    email:'new@example.com',
    age: 25,
    password: 'password123',
};

const cases = [
  { name: 'short username',  change: { username: 'ab' } },
  { name: 'uppercase user',  change: { username: 'Abc123' } },
  { name: 'bad email',       change: { email: 'abc' } },
  { name: 'age too low',     change: { age: '17' } },
  { name: 'age too high',    change: { age: '121' } },
  { name: 'short password',  change: { password: '1234567' } },
];

for (const c of cases) {
  test(`invalid: ${c.name}`, async ({ page }) => {
    await page.goto('YOUR_FORM_URL');
    const d = { ...valid, ...c.change };

    await page.getByLabel(/Username/).fill(d.username);
    await page.getByLabel('Email').fill(d.email);
    await page.getByLabel(/Age/).fill(d.age);
    await page.getByLabel(/Password/).fill(d.password);
    await page.getByLabel('I accept the terms').check();
    await page.getByRole('button', { name: 'Create account' }).click();

    // Form was blocked: success message must NOT appear
    await expect(page.getByText(/success|created/i)).toBeHidden();
  });
}

test('taken usernames are rejected by server', async ({ page }) => {
  for (const name of ['tomsmith', 'admin']) {
    await page.goto('YOUR_FORM_URL');
    await page.getByLabel(/Username/).fill(name);
    await page.getByLabel('Email').fill(valid.email);
    await page.getByLabel(/Age/).fill(valid.age);
    await page.getByLabel(/Password/).fill(valid.password);
    await page.getByLabel('I accept the terms').check();
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByText(/taken|already/i)).toBeVisible();
  }
});

test('valid form succeeds', async ({ page }) => {
  await page.goto('YOUR_FORM_URL');
  await page.getByLabel(/Username/).fill(valid.username);
  await page.getByLabel('Email').fill(valid.email);
  await page.getByLabel(/Age/).fill(valid.age);
  await page.getByLabel(/Password/).fill(valid.password);
  await page.getByLabel('I accept the terms').check();
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page.getByText(/success|created/i)).toBeVisible();
});