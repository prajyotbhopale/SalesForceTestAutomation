const { test, expect } = require('@playwright/test');

test('Environment Test', async ({ page, baseURL }) => {
  console.log('Running on:', baseURL);

  await page.goto('/');
  await expect(page).toHaveURL(baseURL);
});