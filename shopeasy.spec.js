const { test, expect } = require('@playwright/test');

test('ShopEasy homepage loads', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
  console.log('Test Passed - Homepage loaded');
});