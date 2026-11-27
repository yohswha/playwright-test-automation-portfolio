// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should show an empty state when a product search has no matches', async ({ page }) => {
    // 1. From a fresh browser context, navigate to /apps/stackshop/. Enter “No Such Product” in Search products and click Search.
    await page.goto('/apps/stackshop/');
    await page.getByRole('searchbox', { name: 'Search products' }).fill('No Such Product');
    await page.getByRole('button', { name: 'Search', exact: true }).click();

    await expect(page.getByText('0 products', { exact: true })).toBeVisible();
    await expect(page.getByText('No products match your search.')).toBeVisible();
    const products = page.getByRole('region', { name: 'Products' });
    await expect(products.getByRole('article')).toHaveCount(0);
    await expect(products.getByRole('button', { name: 'Add to basket' })).toHaveCount(0);
  });
});
