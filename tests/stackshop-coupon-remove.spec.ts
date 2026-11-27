// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';

test('should restore the original total when an applied coupon is removed', async ({ page }) => {
  await page.goto('/apps/stackshop/');
  await page
    .getByRole('article')
    .filter({ hasText: 'Green Build Mug' })
    .getByRole('button', { name: 'Add to basket' })
    .click();
  await page.getByTestId('nav-basket').click();
  await page.getByTestId('code-input').fill('SAVE10');
  await page.getByTestId('apply-code').click();

  await expect(page.getByRole('complementary', { name: 'Order summary' })).toContainText('£14.79');
  await page.getByRole('button', { name: 'Remove code SAVE10' }).click();

  const summary = page.getByRole('complementary', { name: 'Order summary' });
  await expect(page.getByText('SAVE10 applied')).toHaveCount(0);
  await expect(summary).toContainText('£0.00');
  await expect(summary).toContainText('£15.99');
});
