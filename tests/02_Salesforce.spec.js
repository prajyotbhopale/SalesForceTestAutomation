import { test } from '@playwright/test';


test('login and save session', async ({ page }) => {
  // Go to Salesforce login page
  await page.goto('https://login.salesforce.com/');

  // Fill username
  await page.fill('#username', 'prajyot1818.7362c4fc3700@agentforce.com');

  // Fill password
  await page.fill('#password', '@Blaze18');

  // Click Login
  await page.click('#Login');

  // After successful login, wait for dashboard/home page
  await page.waitForLoadState('networkidle');

  // Save authenticated session (cookies + localStorage)
  await page.context().storageState({
    path: 'auth.json',
  });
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


