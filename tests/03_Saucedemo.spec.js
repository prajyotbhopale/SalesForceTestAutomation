import {test, expect} from '@playwright/test';


test.describe('SauceDemo Login Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Valid login', async ({ page }) => {

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory/);
  });

  test('Invalid login', async ({ page }) => {

    await page.fill('[data-test="username"]', 'invalid_user');
    await page.fill('[data-test="password"]', 'wrong_password');
    await page.click('[data-test="login-button"]');

    const errorLocator = page.locator('[data-test="error"]');

    await expect(errorLocator).toBeVisible();
    await expect(errorLocator).toContainText(
      'Username and password do not match'
    );
  });

});


test('Handle multiple Add to Cart buttons using first, nth, last using same class', async ({ page }) => {

  // 1️⃣ Go to SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // 2️⃣ Login
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // 3️⃣ Get all Add to Cart buttons
  const buttons = page.locator('.btn_inventory');

  // Optional: Print total buttons
  const count = await buttons.count();
  console.log('Total Add to Cart buttons:', count);

  // 4️⃣ Click first button
  await buttons.first().click();
  await expect(buttons.first()).toHaveText('Remove');
  

  // 5️⃣ Click third button (index 2)
  await buttons.nth(3).click();
  await expect(buttons.nth(3)).toHaveText('Remove');
  await page.waitForTimeout(5000)

  // 6️⃣ Click last button
  await buttons.last().click();
  await expect(buttons.last()).toHaveText('Remove');

});


test('Handle buttons using first nth last', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Select ALL buttons
  const buttons = page.locator('button');

  const count = await buttons.count();
  console.log('Total buttons:', count);

  // First button
  console.log('First:', await buttons.first().textContent());
  await buttons.first().click();

  // Second button (index 1)
  console.log('Second:', await buttons.nth(1).textContent());
  await buttons.nth(3).click();

//   // Last button
  console.log('Last:', await buttons.last().textContent());
  await buttons.last().click();

});



test('Loop through all product names', async ({ page }) => {

  // 1️⃣ Go to website
  await page.goto('https://www.saucedemo.com/');

  // 2️⃣ Login
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // 3️⃣ Select all product names
  const items = page.locator('.inventory_item_name');

  // 4️⃣ Count how many products
  const count = await items.count();
  console.log('Total products:', count);

  // 5️⃣ Loop through each product
  for (let i = 0; i < count; i++) {
    const text = await items.nth(i).textContent();
    console.log(`Product ${i + 1}:`, text);
  }

});