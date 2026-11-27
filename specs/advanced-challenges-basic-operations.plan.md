# Advanced Challenges — Basic Operations Test Plan

## Application Overview

Plan for the AI Testing Playground's Advanced Challenges (#23 API Intercept and #24 New Tab / Popup). Cover live data loading, deterministic mocked API success and failure, plus capturing and confirming the popup. Each scenario starts from a fresh browser context, navigates to the configured AI Playground base URL, and runs independently. The blank seed test is tests/seed.spec.ts.

## Test Scenarios

### 1. Advanced Challenges — Basic Operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. should load and display all users from the live API

**File:** `tests/advanced-challenges.spec.ts`

**Steps:**
  1. Start in a fresh browser context and navigate to the AI Testing Playground base URL.
    - expect: The page title contains “AI Testing Playground”.
    - expect: The API Intercept section is available and no user results are loaded yet.
  2. In Advanced Challenges, click “Fetch User Data”.
    - expect: The status changes to indicate that 3 users loaded.
    - expect: Three user records are displayed.
    - expect: The records include Alex Johnson (QA Engineer), Sarah Mitchell (Senior SDET), and James Carter (Test Automation Lead), with their email addresses.

#### 1.2. should render the API response when the request is intercepted with mock data

**File:** `tests/advanced-challenges.spec.ts`

**Steps:**
  1. Start from a fresh page. Before navigating or clicking, register a Playwright route for **/api/user.json that fulfills the request with HTTP 200 and two distinct user records.
    - expect: The route is registered before the page triggers the fetch.
  2. Navigate to the AI Testing Playground and click “Fetch User Data”.
    - expect: The status indicates that 2 users loaded.
    - expect: Exactly two user records are shown and their displayed names, emails, and roles match the mocked response.
    - expect: The live endpoint is not required for this scenario.

#### 1.3. should show an error and no user records when the API returns HTTP 500

**File:** `tests/advanced-challenges.spec.ts`

**Steps:**
  1. Start from a fresh page. Register a Playwright route for **/api/user.json that fulfills the request with HTTP 500 before triggering the fetch.
    - expect: The route is ready before the page loads or the user clicks the fetch button.
  2. Navigate to the AI Testing Playground and click “Fetch User Data”.
    - expect: The status displays an HTTP 500 failure message.
    - expect: No user records are displayed.
    - expect: The test completes without a fixed sleep by waiting for the status text.

#### 1.4. should open the order confirmation popup and confirm it

**File:** `tests/advanced-challenges.spec.ts`

**Steps:**
  1. Start in a fresh browser context and navigate to the AI Testing Playground base URL.
    - expect: The New Tab / Popup section is available.
  2. Set up a Playwright popup/page event wait, then click “Open Confirmation”.
    - expect: A new page opens in the same browser context.
    - expect: The new page shows the heading “Order Confirmation”, reference “WDU-POPUP-001”, and the confirmation note.
  3. In the popup, click “Confirm”.
    - expect: “Confirmed!” becomes visible in the popup.
    - expect: The original page remains open and reports that a new tab was opened.
