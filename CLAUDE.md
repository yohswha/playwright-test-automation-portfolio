# CLAUDE.md

Playwright + TypeScript test automation project targeting the WebDriverUniversity AI Playground
(`baseURL: https://www.webdriveruniversity.com/AI-Playground/`). Tests live in `./tests` and run on
Chromium, Firefox and WebKit (see `playwright.config.ts`).

## Commands

- Run all tests: `npx playwright test`
- Run one file: `npx playwright test tests/example.spec.ts`
- Run one browser: `npx playwright test --project=chromium`
- Debug / UI mode: `npx playwright test --debug` · `npx playwright test --ui`
- Open last report: `npx playwright show-report`
- Generate locators: `npx playwright codegen https://www.webdriveruniversity.com/AI-Playground/`

## Testing Best Practices

### Test design
- **Test user-visible behavior**, not implementation details (CSS classes, internal DOM structure, JS state).
- **One behavior per test.** A test name should describe the expected outcome, e.g. `should show error when email is invalid`.
- **Tests must be independent and isolated.** No test may rely on another test's state or execution order; each test gets its own `page`/context. `fullyParallel: true` is on — write tests that are safe to run in parallel.
- Follow **Arrange → Act → Assert**. Keep setup in `test.beforeEach` or fixtures, not copy-pasted.
- Cover the **happy path, negative cases, and edge cases** (empty input, max length, special characters, invalid formats).
- Keep tests **deterministic**: no randomness without a fixed seed, no dependence on the current date/time unless controlled.

### Locators
Prefer locators in this order:
1. `page.getByRole('button', { name: 'Submit' })` — role + accessible name (first choice)
2. `page.getByLabel()`, `page.getByPlaceholder()`, `page.getByText()`, `page.getByAltText()`, `page.getByTitle()`
3. `page.getByTestId()` — when a `data-testid` exists
4. CSS/XPath — **last resort only**; never use long chained or index-based selectors (`div > div:nth-child(3)`).

- Use `exact: true` or filters (`.filter({ hasText })`, `.filter({ has })`) to disambiguate instead of `.first()`/`.nth()`.
- Chain locators to scope to a region: `page.getByRole('form').getByLabel('Email')`.

### Waiting & assertions
- **Never use `page.waitForTimeout()`** or hard-coded sleeps. Rely on Playwright's auto-waiting.
- Use **web-first assertions** that auto-retry:
  - ✅ `await expect(page.getByText('Saved')).toBeVisible()`
  - ❌ `expect(await page.getByText('Saved').isVisible()).toBe(true)`
- Always `await` actions and assertions. Missing `await` = flaky test.
- Use `expect.soft()` only when you deliberately want to collect several failures in one test.
- Assert on something meaningful after every important action (URL, text, visibility, value, count).
- Use `toHaveURL`, `toHaveTitle`, `toHaveText`, `toHaveValue`, `toHaveCount`, `toBeChecked`, `toBeEnabled`, etc. over generic `toBe`.

### Structure & reuse
- Use the **Page Object Model** for pages with repeated interactions: put page objects in `pages/` (e.g. `pages/LoginPage.ts`), keep locators and actions there, and keep **assertions in the test files**.
- Use **custom fixtures** (`test.extend`) to provide page objects, authenticated state, or test data.
- Group related tests with `test.describe`. Use tags (`@smoke`, `@regression`) in titles for filtering: `npx playwright test --grep @smoke`.
- Use `test.step()` to make long flows readable in reports and traces.
- Keep test data in `test-data/` or fixtures — no magic strings scattered through tests.
- Use `baseURL` and relative paths: `await page.goto('')` / `await page.goto('some-page')`, never hard-code the full URL in tests.

### Speed & stability
- Set up state via **API or `storageState`** instead of the UI when the UI flow is not what's under test (e.g. log in once, reuse auth state).
- Mock or stub unreliable third-party calls with `page.route()` when they aren't the subject of the test.
- Don't commit `test.only` (CI enforces `forbidOnly`). Don't leave `test.skip`/`test.fixme` without a comment explaining why.
- A flaky test is a bug: fix the root cause (bad locator, missing await, race) — don't just add retries or timeouts.
- Use traces (`trace: 'on-first-retry'`), screenshots and the HTML report to debug failures.

### Code quality
- TypeScript, `async/await` everywhere, no `any` unless unavoidable.
- Descriptive names for tests, variables and page-object methods (`fillContactForm()`, not `doStuff()`).
- No commented-out code or `console.log` left in committed tests.
- Secrets/credentials go in a `.env` file (loaded via `dotenv`), never hard-coded; `.env` is not committed.

### When writing or changing tests (for Claude)
- Inspect the real page (or use `codegen`) before writing locators — don't guess selectors.
- Run the affected tests after changes and report the actual result, including failures.
- Match the existing project conventions before introducing new patterns or dependencies.
