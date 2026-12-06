const { test } = require('@playwright/test');

// The same button, before and after a redesign.
const pages = {
  'v1 original page': `
    <div class="header">
      <button class="btn-primary">Add to cart</button>
    </div>`,
  'v2 after redesign': `
    <section><div class="wrap"><div class="actions">
      <button class="cta-main">Add to cart</button>
    </div></div></section>`,
};

test.use({ actionTimeout: 2000 }); // fail fast so the demo does not wait 30 seconds

for (const [name, html] of Object.entries(pages)) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await page.setContent(html);
    });

    test('long XPath', async ({ page }) => {
      await page.locator("//div[@class='header']/button[@class='btn-primary']").click();
    });

    test('CSS class', async ({ page }) => {
      await page.locator('.btn-primary').click();
    });

    test('getByRole', async ({ page }) => {
      await page.getByRole('button', { name: 'Add to cart' }).click();
    });
  });
}