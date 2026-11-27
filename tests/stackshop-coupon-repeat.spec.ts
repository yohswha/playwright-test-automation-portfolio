// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';
// this test will fail because the app does not currently prevent duplicate coupon codes from being applied
test('should not apply the same coupon discount more than once', async ({ page }) => {
  await page.goto('/apps/stackshop/');
  await page
    .getByRole('article')
    .filter({ hasText: 'Green Build Mug' })
    .getByRole('button', { name: 'Add to basket' })
    .click();
  await page.getByTestId('nav-basket').click();
  await page.getByTestId('code-input').fill('SAVE10');
  await page.getByTestId('apply-code').click();
  await page.getByTestId('code-input').fill('SAVE10');
  await page.getByTestId('apply-code').click();

  const summary = page.getByRole('complementary', { name: 'Order summary' });
  // This expectation exposes a current application defect: duplicate codes are accepted.
  await expect(page.getByRole('list', { name: 'Applied codes' }).getByRole('listitem')).toHaveCount(1);
  await expect(summary).toContainText('-£1.20');
  await expect(summary).toContainText('£14.79');
});
