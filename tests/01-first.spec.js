const { test, expect } = require('@playwright/test');

test('login page loads', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');   // confirm the title on the day
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});