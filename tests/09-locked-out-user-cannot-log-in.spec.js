// spec: specs/saucedemo-plan.md
// seed: tests/seed.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Scenarios from the Excel sheet', () => {
  test('TC02: Locked out user cannot log in', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // 1. Enter username locked_out_user
    await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');

    // 2. Enter password secret_sauce
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');

    // 3. Click the Login button
    const loginButton = page.getByRole('button', { name: 'Login' });
    await loginButton.click();

    // An error message says the user is locked out
    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Sorry, this user has been locked out.');

    // User stays on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginButton).toBeVisible();
  });
});
