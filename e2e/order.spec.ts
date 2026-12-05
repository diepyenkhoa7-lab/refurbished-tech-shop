import { test, expect } from '@playwright/test';

test('place an order end-to-end', async ({ page }) => {
  await page.goto('/');

  // Home page shows products
  await expect(page.locator('[data-testid^="product-card-"]').first()).toBeVisible();

  // Find an in-stock product and go to its page
  const card = page.locator('[data-testid^="product-card-"]:not(:has([data-testid="sold-out-label"]))').first();
  await card.click();

  // Product page: add to cart
  await expect(page.locator('[data-testid="add-to-cart-button"]')).toBeVisible();
  await page.locator('[data-testid="add-to-cart-button"]').click();

  // Header cart count should be 1
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('1');

  // Go to cart
  await page.locator('[data-testid="cart-link"]').click();
  await expect(page.locator('[data-testid="checkout-button"]')).toBeVisible();

  // Proceed to checkout
  await page.locator('[data-testid="checkout-button"]').click();

  // Fill checkout form
  await page.locator('[data-testid="checkout-name"]').fill('Nguyen Van A');
  await page.locator('[data-testid="checkout-phone"]').fill('0901234567');
  await page.locator('[data-testid="checkout-email"]').fill('a@test.com');
  await page.locator('[data-testid="checkout-address"]').fill('123 Nguyen Trai, Hanoi');

  // Place order
  await page.locator('[data-testid="place-order-button"]').click();

  // Confirmation page
  await expect(page.locator('[data-testid="order-code"]')).toBeVisible();
  const orderCode = await page.locator('[data-testid="order-code"]').textContent();
  expect(orderCode).toMatch(/^ORD-/);

  // Total is shown
  await expect(page.locator('[data-testid="confirmation-total"]')).toBeVisible();
});
