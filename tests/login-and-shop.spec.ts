import { test, expect } from '@playwright/test';

test.describe('Login and Add to Cart Tests', () => {
  const loginUrl = 'https://rahulshettyacademy.com/loginpagePractise/';
  
  // Test credentials shown on login page
  const username = 'rahulshettyacademy';
  const password = 'Learning@830$3mK2';

  test('should login successfully and add Blackberry to cart', async ({ page }) => {
    // Step 1: Navigate to login page
    await page.goto(loginUrl);
    
    // Step 2: Verify login page is loaded
    await expect(page).toHaveTitle(/LoginPage Practise/);

    // Step 3: Fill username (first input field)
    const inputs = page.locator('input[type="text"]');
    await inputs.first().fill(username);

    // Step 4: Fill password (second input field)
    const passwordInputs = page.locator('input[type="password"]');
    await passwordInputs.fill(password);

    // Step 5: Check terms checkbox
    await page.locator('input[type="checkbox"]').check();

    // Step 6: Click Sign In button
    await page.locator('button:has-text("Sign In")').click();

    // Step 7: Wait for shop page to load
    await page.waitForURL('**/angularpractice/shop');
    await expect(page).toHaveTitle('ProtoCommerce');

    // Step 8: Verify Blackberry product is on the page
    const blackberryHeading = page.locator('h4:has-text("Blackberry")');
    await expect(blackberryHeading).toBeVisible();

    // Step 9: Add Blackberry to cart
    const blackberrySection = blackberryHeading.locator('../../..');
    const addButton = blackberrySection.locator('button:has-text("Add")');
    await addButton.click();

    // Step 10: Verify cart updated
    const checkoutButton = page.locator('button:has-text("Checkout")');
    await expect(checkoutButton).toBeVisible();

    console.log('✓ Successfully logged in and added Blackberry to cart');
  });

  test('should add multiple items to cart', async ({ page }) => {
    // Navigate and login
    await page.goto(loginUrl);
    
    const inputs = page.locator('input[type="text"]');
    await inputs.first().fill(username);
    await page.locator('input[type="password"]').fill(password);
    await page.locator('input[type="checkbox"]').check();
    await page.locator('button:has-text("Sign In")').click();

    // Wait for shop page
    await page.waitForURL('**/angularpractice/shop');
    await expect(page).toHaveTitle('ProtoCommerce');

    // Add iPhone X (first product)
    const iphoneSection = page.locator('h4:has-text("iphone X")').locator('../../..');
    const iphoneAddButton = iphoneSection.locator('button:has-text("Add")');
    await iphoneAddButton.click();

    // Add Blackberry (fourth product)
    const blackberrySection = page.locator('h4:has-text("Blackberry")').locator('../../..');
    const blackberryAddButton = blackberrySection.locator('button:has-text("Add")');
    await blackberryAddButton.click();

    // Verify checkout button is visible
    const checkoutButton = page.locator('button:has-text("Checkout")');
    await expect(checkoutButton).toBeVisible();

    console.log('✓ Successfully added multiple items to cart');
  });

  test('should verify Blackberry product details', async ({ page }) => {
    // Navigate and login
    await page.goto(loginUrl);
    
    const inputs = page.locator('input[type="text"]');
    await inputs.first().fill(username);
    await page.locator('input[type="password"]').fill(password);
    await page.locator('input[type="checkbox"]').check();
    await page.locator('button:has-text("Sign In")').click();

    // Wait for shop page
    await page.waitForURL('**/angularpractice/shop');

    // Find Blackberry product
    const blackberryProduct = page.locator('h4:has-text("Blackberry")');
    await expect(blackberryProduct).toBeVisible();

    // Verify product price
    const blackberrySection = page.locator('h4:has-text("Blackberry")').locator('../../..');
    const priceElement = blackberrySection.locator('h5');
    await expect(priceElement).toContainText('$24.99');

    console.log('✓ Blackberry product verified on shop page');
  });
});
