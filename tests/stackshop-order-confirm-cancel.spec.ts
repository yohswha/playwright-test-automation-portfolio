// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { placeSuccessfulGreenBuildMugOrder } from './helpers/stackshop-order';
import {
  StackShopConfirmationPage,
  StackShopOrdersPage,
} from '../pages/stackshop/StackShopPages';

test.describe('StackShop — Basic Operations', () => {
  test('should place an order and show its confirmation', async ({ page }) => {
    const orderNumber = await placeSuccessfulGreenBuildMugOrder(page);
    const confirmation = new StackShopConfirmationPage(page);

    await expect(confirmation.heading).toBeVisible();
    await expect(page.getByText(orderNumber, { exact: true })).toBeVisible();
    await expect(confirmation.items).toContainText('Green Build Mug');
    await expect(confirmation.items).toContainText('£15.99');
    await expect(confirmation.deliveryAndPayment).toContainText('Alex Tester, 10 Test Street, London, AB1 2CD');
    await expect(confirmation.deliveryAndPayment).toContainText('Card ending 4242');
    await expect(confirmation.deliveryAndPayment).not.toContainText('4242 4242 4242 4242');
    await expect(page.getByRole('link', { name: 'Basket (0)' })).toBeVisible();
    await page.reload();
    await expect(confirmation.heading).toBeVisible();
    await expect(page.getByText(orderNumber, { exact: true })).toBeVisible();
  });

  test('should cancel a Processing order from order history', async ({ page }) => {
    const orderNumber = await placeSuccessfulGreenBuildMugOrder(page);
    const orders = new StackShopOrdersPage(page);
    await orders.openFromConfirmation();

    const order = orders.order(orderNumber);
    await expect(order).toContainText('Processing');
    await expect(order).toContainText('Green Build Mug');

    let confirmationMessage = '';
    page.once('dialog', async (dialog) => {
      confirmationMessage = dialog.message();
      await dialog.accept();
    });
    await order.getByRole('button', { name: 'Cancel order' }).click();

    expect(confirmationMessage).toBe(`Cancel order ${orderNumber}?`);
    await expect(order).toContainText('Cancelled');
    await expect(order.getByRole('button', { name: 'Cancel order' })).toHaveCount(0);
  });
});
