// spec: specs/stackshop-basic-operations.plan.md

import { test, expect } from '@playwright/test';

test('should require authentication to view order history', async ({ page }) => {
  await page.goto('/apps/stackshop/orders.html');

  await expect(page).toHaveURL(/\/apps\/stackshop\/login\.html/);
  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
});
