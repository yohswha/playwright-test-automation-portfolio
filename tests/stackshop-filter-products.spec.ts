// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should filter the product catalog by category and name', async ({ page }) => {
    // 1. From a fresh browser context, navigate to /apps/stackshop/.
    await page.goto('/apps/stackshop/');
    await expect(page).toHaveTitle('StackShop | Products');
    await expect(page.getByText('12 products', { exact: true })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Category' })).toHaveValue('All');

    // 2. Enter “Rubber Duck” in Search products, select Desk in Category, and click Search.
    await page.getByRole('searchbox', { name: 'Search products' }).fill('Rubber Duck');
    await page.getByRole('combobox', { name: 'Category' }).selectOption('Desk');
    await page.getByRole('button', { name: 'Search', exact: true }).click();

    await expect(page.getByText('1 product', { exact: true })).toBeVisible();
    const results = page.getByRole('region', { name: 'Products' }).getByRole('article');
    await expect(results).toHaveCount(1);
    await expect(results).toContainText('Rubber Duck');
    await expect(results).toContainText('Desk');
    await expect(results).toContainText('£6.00');
  });
});
