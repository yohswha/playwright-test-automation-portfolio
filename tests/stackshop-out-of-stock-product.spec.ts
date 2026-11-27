// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should not offer purchase of an out-of-stock product', async ({ page }) => {
    // 1. From a fresh browser context, open /apps/stackshop/ and select Red Build Mug.
    await page.goto('/apps/stackshop/');
    await page.getByRole('link', { name: 'Red Build Mug' }).click();

    await expect(page).toHaveTitle('Red Build Mug | StackShop');
    await expect(page.getByRole('heading', { name: 'Red Build Mug' })).toBeVisible();
    await expect(page.getByText('Out of stock', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to basket' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Basket (0)' })).toBeVisible();
  });
});
