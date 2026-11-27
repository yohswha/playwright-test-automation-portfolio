// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should show product details and add an in-stock item to the basket', async ({ page }) => {
    // 1. From a fresh browser context, open /apps/stackshop/ and select Green Build Mug.
    await page.goto('/apps/stackshop/');
    await page.getByRole('link', { name: 'Green Build Mug' }).click();

    await expect(page).toHaveTitle('Green Build Mug | StackShop');
    await expect(page.getByRole('heading', { name: 'Green Build Mug' })).toBeVisible();
    await expect(page.getByText('£12.00', { exact: true })).toBeVisible();
    await expect(page.getByText('25 in stock')).toBeVisible();
    await expect(page.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('1');
    await expect(page.getByRole('heading', { name: 'Customer reviews (2)' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to basket' })).toBeVisible();

    // 2. Click Add to basket once.
    await page.getByRole('button', { name: 'Add to basket' }).click();
    await expect(page.getByRole('link', { name: 'Basket (1)' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Green Build Mug' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to basket' })).toBeVisible();
  });
});
