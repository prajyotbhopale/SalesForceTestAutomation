import { test, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

test('authenticate', async ({ page }) => {
  // Go to Salesforce login page
  await page.goto('https://login.salesforce.com/');

  // Fill login credentials
  await page.getByLabel('Username').fill('prajyot1818.7362c4fc3700@agentforce.com');
  await page.getByLabel('Password').fill('@Blaze18');

  // Click Login
  await page.getByRole('button', { name: 'Log In' }).click();

  // If OTP / verification appears, pause for manual entry
  await page.pause();

  // Example: verify some element visible after login
  // (Replace with real visible element from your Salesforce home page)
  await expect(page).toHaveURL(/home|lightning/);
  console.log(await page.url());
  // Save authenticated session
  await page.context().storageState({ path: authFile });
});


test('Open Salesforce Home Page', async ({ page }) => {
  await page.goto('https://orgfarm-f940752af2-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome');

  await expect(page).toHaveURL(/lightning/);

});



test('Create Account and Verify Details', async ({ page }) => {

  await page.goto('https://orgfarm-f940752af2-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome');

  await expect(page).toHaveURL(/lightning/);

  // Open App Launcher
  await page.getByRole('button', { name: 'App Launcher' }).click();

  // Wait for launcher panel
  await page.getByText('View All').click();

  // Wait properly for Accounts link before clicking
  const accountsLink = page.getByRole('link', { name: 'Accounts' });
  // await accountsLink.waitFor();
  await accountsLink.click();

  // Wait for New button to be visible
  const newButton = page.getByRole('button', { name: 'New' });
  await newButton.waitFor();
  await newButton.click();

    const accountName = 'Blaze';

  const dialog = page.locator('div[role="dialog"]');
  await dialog.locator('input[name="Name"]:visible').fill(accountName);
 
  // await page .locator('div[role="dialog"] input[name="Name"]:visible') .fill(accountName);

  // Fill Account Name
  

  // ✅ FIXED SAVE BUTTON (Scoped + correct selector)
  await dialog.locator('button[name="SaveEdit"]').click();

  // Verify account created
  await expect(page.getByText(accountName)).toBeVisible();
});


