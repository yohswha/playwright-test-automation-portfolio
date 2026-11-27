// spec: specs/advanced-challenges-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Advanced Challenges — Basic Operations', () => {
  test('should load and display all users from the live API', async ({ page }) => {
    // 1. Start in a fresh browser context and navigate to the AI Testing Playground base URL.
    await page.goto('');
    await expect(page).toHaveTitle(/AI Testing Playground/);
    await expect(page.getByRole('heading', { name: 'API Intercept' })).toBeVisible();
    await expect(page.locator('[data-user-id]')).toHaveCount(0);

    // 2. In Advanced Challenges, click “Fetch User Data”.
    await page.getByRole('button', { name: 'Fetch User Data' }).click();
    await expect(page.getByText('✓ 3 users loaded', { exact: true })).toBeVisible();
    await expect(page.locator('[data-user-id]')).toHaveCount(3);

    await expect(page.getByText('Name: Alex Johnson')).toBeVisible();
    await expect(page.getByText('Email: alex.johnson@webdriveruniversity.com')).toBeVisible();
    await expect(page.getByText('Role: QA Engineer')).toBeVisible();
    await expect(page.getByText('Name: Sarah Mitchell')).toBeVisible();
    await expect(page.getByText('Email: sarah.mitchell@webdriveruniversity.com')).toBeVisible();
    await expect(page.getByText('Role: Senior SDET')).toBeVisible();
    await expect(page.getByText('Name: James Carter')).toBeVisible();
    await expect(page.getByText('Email: james.carter@webdriveruniversity.com')).toBeVisible();
    await expect(page.getByText('Role: Test Automation Lead')).toBeVisible();
  });
});
