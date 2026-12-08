// spec: specs/saucedemo-plan.md
// seed: tests/seed.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Scenarios from the Excel sheet', () => {
  test('TC03: Add one item to the cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // Precondition: Logged in as standard_user
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // 1. Click Add to cart on Sauce Labs Backpack
    await page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    // 2. Look at the cart icon
    const cart = page.getByRole('button', { name: /^Cart/ });

    // Cart icon shows 1
    await expect(cart).toHaveText('1');
  });
});
