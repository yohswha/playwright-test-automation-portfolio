// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';
import { placeSuccessfulGreenBuildMugOrder } from './helpers/stackshop-order';
import { StackShopOrdersPage } from '../pages/stackshop/StackShopPages';

test('should keep an order Processing when cancellation is dismissed', async ({ page }) => {
  const orderNumber = await placeSuccessfulGreenBuildMugOrder(page);
  const orders = new StackShopOrdersPage(page);
  await orders.openFromConfirmation();

  const order = orders.order(orderNumber);
  await expect(order).toContainText('Processing');

  let confirmationMessage = '';
  page.once('dialog', async (dialog) => {
    confirmationMessage = dialog.message();
    await dialog.dismiss();
  });
  await order.getByRole('button', { name: 'Cancel order' }).click();

  expect(confirmationMessage).toBe(`Cancel order ${orderNumber}?`);
  await expect(order).toContainText('Processing');
  await expect(order.getByRole('button', { name: 'Cancel order' })).toBeVisible();
});
