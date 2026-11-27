// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should remove an item and return the basket to empty', async ({ page }) => {
    await page.goto('/apps/stackshop/');
    await page
      .getByRole('article')
      .filter({ hasText: 'Green Build Mug' })
      .getByRole('button', { name: 'Add to basket' })
      .click();
    await page.getByTestId('nav-basket').click();

    await page.getByRole('button', { name: 'Remove Green Build Mug' }).click();

    await expect(page.getByText('Your basket is empty.')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Basket (0)' })).toBeVisible();
  });
});
