// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should apply SAVE10 and recalculate the order summary', async ({ page }) => {
    // 1. From a fresh browser context, add one Green Build Mug and open the basket.
    await page.goto('/apps/stackshop/');
    await page
      .getByRole('article')
      .filter({ hasText: 'Green Build Mug' })
      .getByRole('button', { name: 'Add to basket' })
      .click();
    await page.getByTestId('nav-basket').click();

    const summary = page.getByRole('complementary', { name: 'Order summary' });
    await expect(summary).toContainText('£12.00');
    await expect(summary).toContainText('£0.00');

    // 2. Enter SAVE10 in Discount code and click Apply.
    await page.getByTestId('code-input').fill('SAVE10');
    await page.getByTestId('apply-code').click();

    await expect(page.getByText('SAVE10 applied')).toBeVisible();
    await expect(summary).toContainText('-£1.20');
    await expect(summary).toContainText('£14.79');
  });
});
