import { test, expect } from '@playwright/test';

test('Login to Salesforce', async ({ page }) => {
  await page.goto('https://login.salesforce.com/');

  // Fill username
  await page.fill('#username', 'prajyot1818.7362c4fc3700@agentforce.com');

  // Fill password
  await page.fill('#password', '@Blaze18');

  // Click Login button
  await page.click('#Login');

  // After login success, just wait for page load
  await page.waitForLoadState('networkidle');

  // Save session
  await page.context().storageState({ path: 'storageState.json' });
});

test('Invalid Password', async ({ page }) => {
  await page.goto('https://login.salesforce.com/');
  await page.fill('#username', 'prajyot1818.7362c4fc3700@agentforce.com');
  await page.fill('#password', 'jashfdj');
  await page.click('#Login');

  await expect(page.locator('#error')).toBeVisible();
});

test('Empty Fields', async ({ page }) => {
  await page.goto('/');
  await page.click('#Login');
  await expect(page.locator('#error')).toBeVisible();
  await page.waitForTimeout(5000);
});