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
  test('should require delivery address fields before continuing to payment', async ({ page }) => {
    // 1. From a fresh context, add one Green Build Mug, start checkout, and sign in with the published Alex practice account.
    const products = new StackShopProductsPage(page);
    await products.goto();
    await products.addToBasket('Green Build Mug');
    await new StackShopHeader(page).openBasket();
    await new StackShopBasketPage(page).openCheckout();
    await new StackShopLoginPage(page).signIn('alex@stackshop.test', 'Password123!');

    await expect(page).toHaveURL(/\/apps\/stackshop\/checkout\.html$/);
    await expect(page.getByLabel('Address')).toHaveValue('');
    await expect(page.getByLabel('Town or city')).toHaveValue('');
    await expect(page.getByLabel('Postcode')).toHaveValue('');

    // 2. Click Continue to payment without completing the required delivery fields.
    await page.getByTestId('continue-to-payment').click();

    await expect(page.getByText('Enter your address')).toBeVisible();
    await expect(page.getByText('Enter your town or city')).toBeVisible();
    await expect(page.getByText('Enter your postcode')).toBeVisible();
    await expect(page.getByLabel('Card number')).toHaveCount(0);
  });
});
