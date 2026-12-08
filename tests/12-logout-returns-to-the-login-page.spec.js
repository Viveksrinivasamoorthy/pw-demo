// spec: specs/saucedemo-plan.md
// seed: tests/seed.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Scenarios from the Excel sheet', () => {
  test('TC05: Logout returns to the login page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // Precondition: Logged in as standard_user
    const loginButton = page.getByRole('button', { name: 'Login' });
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await loginButton.click();

    // 1. Open the menu
    await page.getByRole('button', { name: 'Open Menu' }).click();

    // 2. Click Logout
    await page.getByRole('button', { name: 'Logout' }).click();

    // Login page is shown
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();

    // Login button is visible
    await expect(loginButton).toBeVisible();
  });
});
