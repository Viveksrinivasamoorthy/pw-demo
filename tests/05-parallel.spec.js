const { test, expect } = require('@playwright/test');

for (let i = 1; i <= 10; i++) {
  test(`login page loads #${i}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
}