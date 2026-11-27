// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should show the empty basket and allow browsing products', async ({ page }) => {
    // 1. From a fresh browser context, navigate to /apps/stackshop/basket.html.
    await page.goto('/apps/stackshop/basket.html');

    await expect(page.getByRole('heading', { name: 'Your basket' })).toBeVisible();
    await expect(page.getByText('Your basket is empty.')).toBeVisible();
    const browseProducts = page.getByRole('link', { name: 'Browse products' });
    await expect(browseProducts).toBeVisible();
    await expect(page.getByRole('link', { name: 'Checkout' })).toHaveCount(0);
    await browseProducts.click();
    await expect(page).toHaveTitle('StackShop | Products');
  });
});
