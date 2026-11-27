// spec: specs/advanced-challenges-basic-operations.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

const MOCK_USERS = [
  { id: 101, name: 'Morgan Mock', email: 'morgan.mock@example.test', role: 'QA Analyst' },
  { id: 102, name: 'Riley Fixture', email: 'riley.fixture@example.test', role: 'Automation Engineer' },
];

test.describe('Advanced Challenges — Basic Operations', () => {
  test('should render the API response when the request is intercepted with mock data', async ({ page }) => {
    // 1. Start from a fresh page. Before navigating or clicking, register a Playwright route for **/api/user.json that fulfills the request with HTTP 200 and two distinct user records.
    await page.route('**/api/user.json', route =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_USERS) })
    );

    // 2. Navigate to the AI Testing Playground and click “Fetch User Data”.
    await page.goto('');
    await page.getByRole('button', { name: 'Fetch User Data' }).click();
    await expect(page.getByText('✓ 2 users loaded', { exact: true })).toBeVisible();

    const userRecords = page.locator('[data-user-id]');
    await expect(userRecords).toHaveCount(2);
    await expect(page.getByText('Name: Morgan Mock')).toBeVisible();
    await expect(page.getByText('Email: morgan.mock@example.test')).toBeVisible();
    await expect(page.getByText('Role: QA Analyst')).toBeVisible();
    await expect(page.getByText('Name: Riley Fixture')).toBeVisible();
    await expect(page.getByText('Email: riley.fixture@example.test')).toBeVisible();
    await expect(page.getByText('Role: Automation Engineer')).toBeVisible();
  });
});
