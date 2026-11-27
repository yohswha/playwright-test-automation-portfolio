import { test, expect } from '@playwright/test';



test.beforeEach(async ({ page }) => {
  // Go to the starting url before each test.
  await page.goto('');
});


test('has title', async ({ page }) => {

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/AI Testing Playground/);
});

test("Dynamic Selectors", async ({ page }) => {
  // Click the link with text "Dynamic Selectors"

  await page.getByTestId('dynamic-login-card').click();
  await page.getByRole('textbox', { name: 'Username' }).fill('UserExample');
  await page.getByRole('textbox', { name: 'Password' }).fill('Passwd');
  await page.getByTestId('dynamic-login-card').getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Login successful', { exact: true })).toBeVisible();
});



