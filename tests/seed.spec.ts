import { test, expect } from '@playwright/test';

test.describe('AI Testing Playground — Smoke', () => {
  test('should open the AI Testing Playground', async ({ page }) => {
    await page.goto('');
    await expect(page).toHaveTitle(/AI Testing Playground/);
  });
});
