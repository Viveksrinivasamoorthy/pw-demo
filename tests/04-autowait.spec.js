const { test, expect } = require('@playwright/test');

test('auto-wait: the button appears after 2 seconds', async ({ page }) => {
  await page.setContent(`
    <button id="pay" style="display:none" onclick="this.textContent='Paid'">Pay now</button>
    <script>
      setTimeout(() => { document.getElementById('pay').style.display = 'block'; }, 2000);
    </script>`);

  // No sleep and no explicit wait: click() waits until the button is visible and ready.
  await page.getByRole('button', { name: 'Pay now' }).click();
  await expect(page.getByRole('button', { name: 'Paid' })).toBeVisible();
});