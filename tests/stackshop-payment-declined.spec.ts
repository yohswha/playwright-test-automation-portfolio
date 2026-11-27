// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { prepareGreenBuildMugPayment } from './helpers/stackshop-order';
import {
  StackShopBasketPage,
  StackShopHeader,
  StackShopPaymentPage,
} from '../pages/stackshop/StackShopPages';

test.describe('StackShop — Basic Operations', () => {
  test('should keep the order unplaced when the documented test card is declined', async ({ page }) => {
    // 1. From a fresh context, add one Green Build Mug, sign in with the published Alex practice account, enter a valid UK delivery address (for example 10 Test Street, London, AB1 2CD), and continue to Payment.
    await prepareGreenBuildMugPayment(page);

    await expect(page).toHaveURL(/\/apps\/stackshop\/payment\.html$/);
    await expect(page.getByText(/Delivering to: Alex Tester, 10 Test Street, London, AB1 2CD/)).toBeVisible();
    await expect(page.getByText('Test cards only. Never enter a real card.')).toBeVisible();
    const payment = new StackShopPaymentPage(page);
    await expect(payment.summary).toContainText('£15.99');

    // 2. Enter Alex Tester as the cardholder, 4000 0000 0000 0002 as the card number, a future MM/YY expiry, and any three-digit CVV. Click Place order.
    await payment.fillCard('4000 0000 0000 0002', '12/29', '123');
    await payment.placeOrder();

    await expect(page).toHaveURL(/\/apps\/stackshop\/payment\.html$/);
    await expect(page.getByRole('alert')).toHaveText('Your card was declined. Try another card.');
    await expect(page.getByRole('link', { name: 'Basket (1)' })).toBeVisible();
    await new StackShopHeader(page).openBasket();
    await expect(new StackShopBasketPage(page).itemRow('Green Build Mug')).toContainText('£12.00');
  });
});
