// spec: specs/advanced-challenges-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Advanced Challenges — Basic Operations', () => {
  test('should show an error and no user records when the API returns HTTP 500', async ({ page }) => {
    // 1. Start from a fresh page. Register a Playwright route for **/api/user.json that fulfills the request with HTTP 500 before triggering the fetch.
    await page.route('**/api/user.json', route =>
      route.fulfill({ status: 500, contentType: 'text/plain', body: 'Internal Server Error' })
    );

    // 2. Navigate to the AI Testing Playground and click “Fetch User Data”.
    await page.goto('');
    await page.getByRole('button', { name: 'Fetch User Data' }).click();

    const status = page.locator('#intercept-status');
    await expect(status).toContainText('HTTP 500');
    await expect(page.locator('[data-user-id]')).toHaveCount(0);
  });
});
