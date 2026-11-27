// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';
import {
  StackShopBasketPage,
  StackShopHeader,
  StackShopLoginPage,
  StackShopProductsPage,
} from '../pages/stackshop/StackShopPages';

test('should block checkout when the postcode format is invalid', async ({ page }) => {
  const products = new StackShopProductsPage(page);
  await products.goto();
  await products.addToBasket('Green Build Mug');
  await new StackShopHeader(page).openBasket();
  await new StackShopBasketPage(page).openCheckout();
  await new StackShopLoginPage(page).signIn('alex@stackshop.test', 'Password123!');
  await page.getByLabel('Address').fill('10 Test Street');
  await page.getByLabel('Town or city').fill('London');
  await page.getByLabel('Postcode').fill('NOT A POSTCODE');
  await page.getByRole('button', { name: 'Continue to payment' }).click();

  await expect(page).toHaveURL(/\/apps\/stackshop\/checkout\.html$/);
  await expect(page.getByRole('heading', { name: 'Payment' })).toHaveCount(0);
  await expect(page.getByLabel('Postcode')).toHaveAttribute('aria-invalid', 'true');
});
