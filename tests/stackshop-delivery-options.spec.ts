// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';
import {
  StackShopBasketPage,
  StackShopHeader,
  StackShopLoginPage,
  StackShopProductsPage,
} from '../pages/stackshop/StackShopPages';

test('should apply free standard delivery at the threshold and recalculate express delivery', async ({ page }) => {
  const products = new StackShopProductsPage(page);
  await products.goto();
  await products.openProduct('Green Build Mug');
  await page.getByRole('spinbutton', { name: 'Quantity' }).fill('5');
  await page.getByRole('button', { name: 'Add to basket' }).click();
  await new StackShopHeader(page).openBasket();
  await new StackShopBasketPage(page).openCheckout();
  await new StackShopLoginPage(page).signIn('alex@stackshop.test', 'Password123!');

  const summary = page.getByRole('complementary', { name: 'Order summary' });
  await expect(summary).toContainText('£60.00');
  await expect(summary).toContainText('Free');

  await page.getByRole('radio', { name: /Express \(next day\): £6\.99/ }).check();
  await expect(summary).toContainText('£6.99');
  await expect(summary).toContainText('£66.99');
});
