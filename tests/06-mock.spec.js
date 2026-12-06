const { test, expect } = require('@playwright/test');

test('UI shows a friendly message when the API fails (mocked)', async ({ page }) => {
  // A tiny page that loads orders from an API
  await page.route('https://demo.test/', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: `<div id="msg">Loading...</div>
        <script>
          fetch('/api/orders')
            .then((r) => { if (!r.ok) throw new Error('bad'); return r.json(); })
            .then(() => { document.getElementById('msg').textContent = 'Orders loaded'; })
            .catch(() => { document.getElementById('msg').textContent = 'Something went wrong'; });
        </script>`,
    })
  );

  // Make the server "fail" on demand
  await page.route('https://demo.test/api/orders', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  await page.goto('https://demo.test/');
  await expect(page.locator('#msg')).toHaveText('Something went wrong');
});