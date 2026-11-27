// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

// Note: this test will fail because the app does not currently prevent quantities above available stock from being applied
test.describe('StackShop — Basic Operations', () => {
  test('should prevent a basket quantity from exceeding available stock', async ({ page }) => {
    // 1. From a fresh browser context, add one Green Build Mug, open the basket, and set its quantity to 26 (the product page reports 25 in stock). Commit the quantity change.
    await page.goto('/apps/stackshop/');
    await page
      .getByRole('article')
      .filter({ hasText: 'Green Build Mug' })
      .getByTestId('add-to-basket')
      .click();
    await page.getByTestId('nav-basket').click();

    const quantity = page.getByTestId('line-qty');
    await quantity.fill('26');
    await quantity.press('Tab');

    await expect(quantity).not.toHaveValue('26');
  });
});
