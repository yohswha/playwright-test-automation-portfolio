// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';
import { prepareGreenBuildMugPayment } from './helpers/stackshop-order';
import { StackShopPaymentPage } from '../pages/stackshop/StackShopPages';

test('should not place an order when payment fields are empty', async ({ page }) => {
  await prepareGreenBuildMugPayment(page);
  await new StackShopPaymentPage(page).placeOrder();

  await expect(page).toHaveURL(/\/apps\/stackshop\/payment\.html$/);
  await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();
  await expect(page.getByLabel('Name on card')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Basket (1)' })).toBeVisible();
});
