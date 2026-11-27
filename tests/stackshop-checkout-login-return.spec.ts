// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import {
  StackShopBasketPage,
  StackShopHeader,
  StackShopLoginPage,
  StackShopProductsPage,
} from '../pages/stackshop/StackShopPages';

test.describe('StackShop — Basic Operations', () => {
  test('should require login before checkout and return to checkout after sign-in', async ({ page }) => {
    // 1. From a fresh signed-out context, add one Green Build Mug and open the basket. Click Checkout.
    const products = new StackShopProductsPage(page);
    await products.goto();
    await products.addToBasket('Green Build Mug');
    await new StackShopHeader(page).openBasket();
    await new StackShopBasketPage(page).openCheckout();

    await expect(page).toHaveURL(/\/apps\/stackshop\/login\.html\?next=checkout\.html$/);

    // 2. Sign in with the published practice account alex@stackshop.test and password Password123!.
    await new StackShopLoginPage(page).signIn('alex@stackshop.test', 'Password123!');

    await expect(page).toHaveURL(/\/apps\/stackshop\/checkout\.html$/);
    await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log out (Alex Tester)' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Basket (1)' })).toBeVisible();
  });
});
