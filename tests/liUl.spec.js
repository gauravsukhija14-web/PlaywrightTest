import{test, expect} from '@playwright/test'
test('ul li selet option verify',async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("input[placeholder='Username']").fill("Admin")
await page.locator("input[placeholder='Password']").fill("admin123")
await page.locator("//button[normalize-space()='Login']").click()
await page.getByRole('link', { name: 'Claim' }).click();
  // ...login and open Claim first...

  // Open the Configuration dropdown
  await page.locator('.oxd-topbar-body-nav-tab', { hasText: 'Configuration' }).click();

  const menu = page.locator('ul.oxd-dropdown-menu');
  const options = menu.getByRole('menuitem');

  // 1. Dropdown is visible
  await expect(menu).toBeVisible();

  // 2. Exactly 2 options
  await expect(options).toHaveCount(2);

  // 3. Each option is visible
  await expect(options.nth(0)).toBeVisible();
  await expect(options.nth(1)).toBeVisible();

  // 4. Text and order
  await expect(options).toHaveText(['Events', 'Expense Types']);
    })