import { test, expect } from '@playwright/test';

test.describe('Navigation Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com');
  });

  test('page loads successfully', async ({ page }) => {
    const heading = await page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('can navigate through page', async ({ page }) => {
    const pageTitle = await page.title();
    expect(pageTitle.length).toBeGreaterThan(0);
  });
});
