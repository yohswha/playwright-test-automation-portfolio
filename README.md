# Playwright Test Automation Portfolio

An end-to-end test automation portfolio built with Playwright and TypeScript. It covers WebDriverUniversity AI Playground and Stackshop, runs in Chromium and Firefox, and uses Allure for test reporting.

[View the Allure test report](https://yohswha.github.io/playwright-test-automation-portfolio/)

## Requirements

- Node.js LTS and npm
- Git (optional, for cloning the repository)

## Dependencies

Development dependencies are listed in `package.json`:

| Package | Purpose |
| --- | --- |
| `@playwright/test` | Test framework and browser automation |
| `typescript` | TypeScript compiler and type checking |
| `@types/node` | Node.js type definitions for TypeScript |
| `allure-playwright` | Allure reporter for Playwright test results |
| `allure-commandline` | Generates HTML Allure reports |

## Installation

Clone the repository and navigate to its directory:

```bash
git clone <REPOSITORY_URL>
cd playwright-test-automation-portfolio
```

Install the dependencies locked in `package-lock.json` and the configured browsers:

```bash
npm ci
npx playwright install chromium firefox
```

## Basic Commands

Run all tests:

```bash
npx playwright test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
```

Run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

List the discovered tests:

```bash
npx playwright test --list
```

Open interactive mode or debug the tests:

```bash
npx playwright test --ui
npx playwright test --debug
```

Generate and open the Allure report locally (requires Java 17):

```bash
npx allure generate allure-results --clean --output allure-report
npx allure open allure-report
```

## GitHub Actions and GitHub Pages

The `.github/workflows/playwright-pages.yml` workflow runs tests on every push to `main`, on pull requests targeting `main`, and when manually triggered from GitHub Actions. It generates an Allure report and stores it as an artifact for 14 days.

On pushes to `main`, the workflow also publishes the report to GitHub Pages. To enable the initial deployment:

1. Push the repository to GitHub and open **Settings > Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Under **Settings > Actions > General**, allow the workflow permissions required to deploy to Pages if repository or organization policies restrict them.
4. Run the workflow or push to `main`. The published URL will appear under **Deployments** or **Settings > Pages**.

The report is published only from `main`. Pull requests run the tests but do not deploy to Pages.
