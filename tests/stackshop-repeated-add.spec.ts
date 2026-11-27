// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';

test('should combine repeated additions of the same product in the basket', async ({ page }) => {
  await page.goto('/apps/stackshop/');
  const mugCard = page.getByRole('article').filter({ hasText: 'Green Build Mug' });
  const addButton = mugCard.getByRole('button', { name: 'Add to basket' });
  await addButton.click();
  await addButton.click();
  await page.getByTestId('nav-basket').click();

  await expect(page.getByRole('row').filter({ hasText: 'Green Build Mug' })).toHaveCount(1);
  await expect(page.getByTestId('line-qty')).toHaveValue('2');
});
