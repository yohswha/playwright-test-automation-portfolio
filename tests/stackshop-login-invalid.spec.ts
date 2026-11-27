// spec: specs/stackshop-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('StackShop — Basic Operations', () => {
  test('should reject invalid login credentials', async ({ page }) => {
    // 1. From a fresh browser context, navigate to /apps/stackshop/login.html. Enter unknown@stackshop.test and an incorrect password, then click Log in.
    await page.goto('/apps/stackshop/login.html');
    await page.getByTestId('email').fill('unknown@stackshop.test');
    await page.getByTestId('password').fill('IncorrectPassword456!');
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL(/\/apps\/stackshop\/login\.html$/);
    await expect(page.getByRole('alert')).toHaveText('Email or password is incorrect.');
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('button', { name: /Log out/ })).toHaveCount(0);
  });
});
