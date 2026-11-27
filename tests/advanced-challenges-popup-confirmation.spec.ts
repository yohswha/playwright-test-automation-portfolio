// spec: specs/advanced-challenges-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Advanced Challenges — Basic Operations', () => {
  test('should open the order confirmation popup and confirm it', async ({ page }) => {
    // 1. Start in a fresh browser context and navigate to the AI Testing Playground base URL.
    await page.goto('');
    await expect(page.getByRole('heading', { name: 'New Tab / Popup' })).toBeVisible();

    // 2. Set up a Playwright popup/page event wait, then click “Open Confirmation”.
    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Open Confirmation' }).click();
    const popup = await popupPromise;

    await expect(popup.getByRole('heading', { name: 'Order Confirmation' })).toBeVisible();
    await expect(popup.getByText('WDU-POPUP-001', { exact: true })).toBeVisible();
    await expect(popup.getByText('Assert this content from the new tab in your automated test.')).toBeVisible();

    // 3. In the popup, click “Confirm”.
    await popup.getByRole('button', { name: 'Confirm' }).click();
    await expect(popup.getByText('Confirmed!', { exact: true })).toBeVisible();
    await expect(page.getByText('New tab opened — switch to it and assert its content.')).toBeVisible();
    await expect(page).toHaveURL(/AI-Playground/);
  });
});
