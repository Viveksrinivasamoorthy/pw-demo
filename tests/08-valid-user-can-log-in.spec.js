// spec: specs/saucedemo-plan.md
// seed: tests/seed.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Scenarios from the Excel sheet', () => {
  test('TC01: Valid user can log in', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // 1. Enter username standard_user
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');

    // 2. Enter password secret_sauce
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');

    // 3. Click the Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Products page opens
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // Six products are listed
    await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(6);
  });
});
