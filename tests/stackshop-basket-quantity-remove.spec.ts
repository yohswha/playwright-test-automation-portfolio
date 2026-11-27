// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should recalculate basket totals when quantity changes', async ({ page }) => {
    // 1. From a fresh browser context, add one Green Build Mug and open the basket.
    await page.goto('/apps/stackshop/');
    const greenBuildMug = page.getByRole('article').filter({ hasText: 'Green Build Mug' });
    await greenBuildMug.getByRole('button', { name: 'Add to basket' }).click();
    await page.getByRole('link', { name: 'Basket (1)' }).click();

    const mugRow = page.getByRole('row').filter({ hasText: 'Green Build Mug' });
    await expect(mugRow).toContainText('£12.00');
    const quantity = page.getByRole('spinbutton', { name: 'Quantity for Green Build Mug' });
    await expect(quantity).toHaveValue('1');

    // 2. Change Quantity for Green Build Mug to 3 and commit the edit by moving focus away from the field.
    await quantity.fill('3');
    await quantity.press('Tab');

    await expect(mugRow).toContainText('£36.00');
    const summary = page.getByRole('complementary', { name: 'Order summary' });
    await expect(summary).toContainText('£36.00');
    await expect(summary).toContainText('£3.99');
    await expect(summary).toContainText('£39.99');

  });
});
