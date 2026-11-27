// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';

test('should accept a basket quantity equal to available stock', async ({ page }) => {
  await page.goto('/apps/stackshop/');
  await page.getByRole('link', { name: 'Green Build Mug' }).click();
  await page.getByRole('spinbutton', { name: 'Quantity' }).fill('25');
  await page.getByRole('button', { name: 'Add to basket' }).click();
  await page.getByTestId('nav-basket').click();

  const mugRow = page.getByRole('row').filter({ hasText: 'Green Build Mug' });
  await expect(page.getByTestId('line-qty')).toHaveValue('25');
  await expect(mugRow).toContainText('£300.00');
});
