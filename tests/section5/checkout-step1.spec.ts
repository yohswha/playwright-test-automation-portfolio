import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../pages/CheckoutPage';

const HEADPHONES = 'Wireless Headphones';
const USB_HUB = 'USB-C Hub 7-in-1';

test.describe('Challenge 25 — Shop & Checkout, Step 1 (Products)', () => {
  let checkout: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    checkout = new CheckoutPage(page);
    await checkout.goto();
  });

  test('AC-001 should have an empty cart on page load @smoke', async () => {
    await expect(checkout.cartHeading).toHaveText('Cart 0');
    await expect(checkout.emptyCartMessage).toBeVisible();
    await expect(checkout.cartTotal).toHaveText('£0.00');
    await expect(checkout.step1Indicator).toBeVisible();
  });

  test('AC-002 should increment the cart count when a product is added @smoke', async () => {
    await checkout.addProduct(HEADPHONES);
    await expect(checkout.cartHeading).toHaveText('Cart 1');

    await checkout.addProduct(USB_HUB);
    await expect(checkout.cartHeading).toHaveText('Cart 2');
  });

  test('AC-003 should increment the cart count by the selected quantity', async () => {
    await checkout.addProduct(HEADPHONES, 3);
    await expect(checkout.cartHeading).toHaveText('Cart 3');
    await expect(checkout.cartTotal).toHaveText('£269.97');
  });

  test('AC-004 should update the cart total when items are added @smoke', async () => {
    await checkout.addProduct(HEADPHONES);
    await expect(checkout.cartTotal).toHaveText('£89.99');

    await checkout.addProduct(USB_HUB, 2);
    // 89.99 + 2 × 34.99
    await expect(checkout.cartTotal).toHaveText('£159.97');
  });

  test('AC-005 should not proceed to Step 2 with an empty cart @smoke', async () => {
    await checkout.proceedToDelivery();

    await expect(checkout.emptyCartError).toBeVisible();
    await expect(checkout.fullNameInput).toBeHidden();
    await expect(checkout.proceedButton).toBeVisible();
    await expect(checkout.step1Indicator).toBeVisible();
  });

  test('AC-006 should hide the empty-cart error once an item is added', async () => {
    await checkout.proceedToDelivery();
    await expect(checkout.emptyCartError).toBeVisible();

    await checkout.addProduct(HEADPHONES);
    await expect(checkout.emptyCartError).toBeHidden();
  });

  test('AC-007 should move to Step 2 when the cart has items @smoke', async () => {
    await checkout.addProduct(HEADPHONES);
    await checkout.proceedToDelivery();

    await expect(checkout.fullNameInput).toBeVisible();
    await expect(checkout.step2Indicator).toBeVisible();
    await expect(checkout.proceedButton).toBeHidden();
    await expect(checkout.emptyCartError).toBeHidden();
  });
});
