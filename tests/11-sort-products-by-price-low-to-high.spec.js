// spec: specs/saucedemo-plan.md
// seed: tests/seed.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Scenarios from the Excel sheet', () => {
  test('TC04: Sort products by price, low to high', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // Precondition: Logged in as standard_user
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // 1. Open the sort dropdown
    // 2. Choose Price (low to high)
    await page.getByRole('combobox', { name: 'Sort products' }).selectOption('Price (low to high)');

    // Prices are listed from lowest to highest
    await expect(page.getByRole('main').getByText(/^\$\d+\.\d{2}$/)).toHaveText([
      '$7.99',
      '$9.99',
      '$15.99',
      '$15.99',
      '$29.99',
      '$49.99',
    ]);
  });
});
