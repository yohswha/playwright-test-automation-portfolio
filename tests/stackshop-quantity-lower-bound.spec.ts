// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';

// Note: this test will fail because the app does not currently prevent quantities below one from being applied
test('should not allow a basket quantity below one', async ({ page }) => {
  await page.goto('/apps/stackshop/');
  await page
    .getByRole('article')
    .filter({ hasText: 'Green Build Mug' })
    .getByRole('button', { name: 'Add to basket' })
    .click();
  await page.getByTestId('nav-basket').click();

  const quantity = page.getByTestId('line-qty');
  await quantity.fill('0');
  await quantity.press('Tab');

  // This expectation exposes a current application defect: zero is retained.
  await expect(quantity).not.toHaveValue('0');
});
