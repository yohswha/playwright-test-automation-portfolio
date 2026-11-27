// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';
import { prepareGreenBuildMugPayment } from './helpers/stackshop-order';
import {
  StackShopConfirmationPage,
  StackShopOrdersPage,
  StackShopPaymentPage,
} from '../pages/stackshop/StackShopPages';

test('should create only one order after a repeated place-order action', async ({ page }) => {
  await prepareGreenBuildMugPayment(page);
  const payment = new StackShopPaymentPage(page);
  await payment.fillCard('4242 4242 4242 4242', '12/29', '123');
  await page.getByRole('button', { name: 'Place order' }).dblclick();

  const confirmation = new StackShopConfirmationPage(page);
  await expect(confirmation.heading).toBeVisible();
  const orderId = await confirmation.readOrderNumber();

  const orders = new StackShopOrdersPage(page);
  await orders.openFromConfirmation();
  const order = orders.order(orderId);
  await expect(order).toHaveCount(1);
});
