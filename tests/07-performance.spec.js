const { test, expect } = require('@playwright/test');

test('login page loads within budget', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  const timing = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    return {
      timeToFirstByte: Math.round(nav.responseStart),
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
    };
  });
  console.log('Page timings (ms):', timing);
  expect(timing.domContentLoaded).toBeLessThan(5000); // your team sets this budget
});

test('page still works on a slow network (Chromium only)', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'CDP throttling works in Chromium only');
  const client = await page.context().newCDPSession(page);
  await client.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 400, // milliseconds of delay on every request
    downloadThroughput: (400 * 1024) / 8, // about 400 kbps, in bytes per second
    uploadThroughput: (400 * 1024) / 8,
  });
  const start = Date.now();
  await page.goto('https://www.saucedemo.com');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  console.log('Loaded on a slow network in', Date.now() - start, 'ms');
});

test('API answers fast enough', async ({ request }) => {
  const start = Date.now();
  const res = await request.get('https://restful-booker.herokuapp.com/booking');
  const ms = Date.now() - start;
  console.log('API response time (ms):', ms);
  expect(res).toBeOK();
  expect(ms).toBeLessThan(3000);
});