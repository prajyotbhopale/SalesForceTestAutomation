import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.netflix.com/in/');
  await page.getByRole('heading', { name: 'Ready to watch? Enter your' }).first().click();
  await page.getByRole('heading', { name: 'Ready to watch? Enter your' }).first().click();
  await page.getByText('Starts at ₹149. Cancel at any').click();
  await expect(page.getByRole('heading', { name: 'Unlimited movies, shows, and' })).toBeVisible();
  await page.getByRole('heading', { name: 'Unlimited movies, shows, and' }).click();
  await page.getByRole('heading', { name: 'Unlimited movies, shows, and' }).click();
  await page.getByText('Starts at ₹149. Cancel at any').click();
  await page.getByRole('textbox', { name: 'Email address' }).first().click();
  await expect(page.locator('#appMountPoint')).toMatchAriaSnapshot(`
    - text: Email address
    - textbox "Email address"
    - button "Get Started"
    `);
  await page.locator('[id=":Rajalalalb96:"]').selectOption('hi-IN');
  await page.goto('https://www.netflix.com/in-hi/');
  await page.locator('[id=":Rajalalalb96:"]').selectOption('en-IN');
  await page.goto('https://www.netflix.com/in/');
});