# StackShop — Basic Operations Test Plan

## Application Overview

Test the publicly hosted StackShop practice shop at /apps/stackshop/. Scope includes product discovery, stock handling, basket and discount operations, authentication, checkout validation, test-card payment, order history, and cancellation. Run each test independently from a fresh browser context with the default practice data, an empty basket, and a signed-out user. Use only the practice credentials and test card numbers published by the site; no real purchases or card details. Known defects are captured as failing regression tests: the basket accepts quantity 26 despite stock of 25, accepts quantity 0, and allows SAVE10 to be applied twice.

## Test Scenarios

### 1. StackShop — Basic Operations

**Seed:** The StackShop specs use independent fresh browser contexts; `tests/seed.spec.ts` is an AI Playground smoke test and is not their setup fixture.

#### 1.1. should filter the product catalog by category and name

**File:** `tests/stackshop-filter-products.spec.ts`

**Steps:**
  1. From a fresh browser context, navigate to /apps/stackshop/.
    - expect: The page title is “StackShop | Products”.
    - expect: The listing shows 12 products and the Category filter is set to All.
  2. Enter “Rubber Duck” in Search products, select Desk in Category, and click Search.
    - expect: Exactly 1 product is shown.
    - expect: Rubber Duck is shown in the Desk category at £6.00.
    - expect: Products from other categories are not shown.

#### 1.2. should show an empty state when a product search has no matches

**File:** `tests/stackshop-search-no-results.spec.ts`

**Steps:**
  1. From a fresh browser context, navigate to /apps/stackshop/. Enter “No Such Product” in Search products and click Search.
    - expect: The result count reads 0 products.
    - expect: The Products region displays “No products match your search.”
    - expect: No product cards or Add to basket buttons are shown.

#### 1.3. should show product details and add an in-stock item to the basket

**File:** `tests/stackshop-product-detail-add.spec.ts`

**Steps:**
  1. From a fresh browser context, open /apps/stackshop/ and select Green Build Mug.
    - expect: The product detail page shows Green Build Mug, £12.00, and 25 in stock.
    - expect: The quantity control starts at 1 and Add to basket is available.
    - expect: The page shows the customer reviews section.
  2. Click Add to basket once.
    - expect: The navigation basket count updates to 1.
    - expect: The product remains available on the detail page.

#### 1.4. should not offer purchase of an out-of-stock product

**File:** `tests/stackshop-out-of-stock-product.spec.ts`

**Steps:**
  1. From a fresh browser context, open /apps/stackshop/ and select Red Build Mug.
    - expect: The detail page identifies Red Build Mug as Out of stock.
    - expect: No Add to basket control is available.
    - expect: The navigation basket count remains 0.

#### 1.5. should show the empty basket and allow browsing products

**File:** `tests/stackshop-empty-basket.spec.ts`

**Steps:**
  1. From a fresh browser context, navigate to /apps/stackshop/basket.html.
    - expect: The page shows “Your basket is empty.”
    - expect: A Browse products link is available.
    - expect: No checkout action is available.

#### 1.6. should recalculate basket totals when quantity changes

**File:** `tests/stackshop-basket-quantity-remove.spec.ts`

**Steps:**
  1. From a fresh browser context, add one Green Build Mug and open the basket.
    - expect: The basket contains one Green Build Mug at £12.00.
    - expect: The initial quantity is 1.
  2. Change Quantity for Green Build Mug to 3 and commit the edit by moving focus away from the field.
    - expect: The line total and subtotal update to £36.00.
    - expect: Standard delivery is £3.99 and the total is £39.99.
**Removal is covered separately in:** `tests/stackshop-basket-remove.spec.ts`

#### 1.7. should prevent a basket quantity from exceeding available stock

**File:** `tests/stackshop-quantity-stock-limit.spec.ts`

**Steps:**
  1. From a fresh browser context, add one Green Build Mug, open the basket, and set its quantity to 26 (the product page reports 25 in stock). Commit the quantity change.
    - expect: The app rejects the over-stock quantity or constrains it to no more than 25.
    - expect: The basket must not display a quantity of 26 or accept an order for more than available stock.
    - Known defect: The current site accepts quantity 26; this test is expected to fail until the application is fixed.

#### 1.8. should apply SAVE10 and recalculate the order summary

**File:** `tests/stackshop-coupon-save10.spec.ts`

**Steps:**
  1. From a fresh browser context, add one Green Build Mug and open the basket.
    - expect: The subtotal is £12.00 and the initial discount is £0.00.
  2. Enter SAVE10 in Discount code and click Apply.
    - expect: The basket shows “SAVE10 applied”.
    - expect: The discount is -£1.20 and the total is £14.79, including standard delivery.

#### 1.9. should reject an unrecognized discount code without changing totals

**File:** `tests/stackshop-coupon-invalid.spec.ts`

**Steps:**
  1. From a fresh browser context, add one Green Build Mug and open the basket.
    - expect: The subtotal is £12.00 and the initial total is £15.99.
  2. Enter INVALID in Discount code and click Apply.
    - expect: An alert displays “Code not recognised: INVALID”.
    - expect: No discount is applied and the total remains £15.99.

#### 1.10. should reject invalid login credentials

**File:** `tests/stackshop-login-invalid.spec.ts`

**Steps:**
  1. From a fresh browser context, navigate to /apps/stackshop/login.html. Enter unknown@stackshop.test and an incorrect password, then click Log in.
    - expect: The user remains on the Log in page.
    - expect: An alert displays “Email or password is incorrect.”
    - expect: The user is not authenticated.

#### 1.11. should require login before checkout and return to checkout after sign-in

**File:** `tests/stackshop-checkout-login-return.spec.ts`

**Steps:**
  1. From a fresh signed-out context, add one Green Build Mug and open the basket. Click Checkout.
    - expect: The user is redirected to the Log in page with a return path to checkout.html.
  2. Sign in with the published practice account alex@stackshop.test and its documented practice password.
    - expect: The user is redirected to the Checkout page.
    - expect: The signed-in header identifies Alex Tester and the basket still contains one item.

#### 1.12. should require delivery address fields before continuing to payment

**File:** `tests/stackshop-checkout-delivery-validation.spec.ts`

**Steps:**
  1. From a fresh context, add one Green Build Mug, start checkout, and sign in with the published Alex practice account.
    - expect: The Checkout page opens at the Delivery step.
    - expect: The address, town or city, and postcode fields are empty.
  2. Click Continue to payment without completing the required delivery fields.
    - expect: The page remains at the Delivery step.
    - expect: Validation messages identify the missing address, town or city, and postcode fields.
    - expect: Payment is not shown.

#### 1.13. should keep the order unplaced when the documented test card is declined

**File:** `tests/stackshop-payment-declined.spec.ts`

**Steps:**
  1. From a fresh context, add one Green Build Mug, sign in with the published Alex practice account, enter a valid UK delivery address (for example 10 Test Street, London, AB1 2CD), and continue to Payment.
    - expect: The Payment page shows the delivery details and order summary.
    - expect: The page states that only test cards should be used and nothing is charged.
  2. Enter Alex Tester as the cardholder, 4000 0000 0000 0002 as the card number, a future MM/YY expiry, and any three-digit CVV. Click Place order.
    - expect: An alert displays “Your card was declined. Try another card.”
    - expect: The user remains on Payment and the order is not placed.
    - expect: The basket item remains available for another payment attempt.

#### 1.14. should place an order, show its confirmation, and cancel it from order history

**File:** `tests/stackshop-order-confirm-cancel.spec.ts`

**Steps:**
  1. From a fresh context, add one Green Build Mug, sign in with the published Alex practice account, enter a valid UK delivery address, and continue to Payment.
    - expect: The Payment page shows the correct item and order summary.
  2. Enter Alex Tester as the cardholder, use the documented success test card 4242 4242 4242 4242, a future MM/YY expiry, and a three-digit CVV. Click Place order.
    - expect: A confirmation page states “Thank you, your order is placed”.
    - expect: The confirmation shows the purchased item, total, delivery details, and card ending 4242.
    - expect: The basket count is 0.
  3. Verify the basket is empty after successful placement.
    - expect: The basket count is 0.

#### 1.15. should cancel a Processing order from order history

**File:** `tests/stackshop-order-confirm-cancel.spec.ts`

**Steps:**
  1. Place an order using the documented success test card.
  2. Open View my orders and locate the new order.
    - expect: The order appears with Processing status and the correct item.
  3. Click Cancel order and accept the confirmation dialog.
    - expect: The status changes to Cancelled and the Cancel order action is no longer available.

#### 1.16. should accept a quantity equal to available stock

**File:** `tests/stackshop-quantity-stock-boundary.spec.ts`

- Set Green Build Mug quantity to 25.
- Expect the basket to accept 25 and calculate the £300.00 subtotal.

#### 1.17. should combine repeated additions of the same product

**File:** `tests/stackshop-repeated-add.spec.ts`

- Add the same product twice from the catalog.
- Expect one basket line with quantity 2 and the correct combined total.

#### 1.18. should recalculate standard and express delivery at the free-delivery threshold

**File:** `tests/stackshop-delivery-options.spec.ts`

- Set the basket subtotal to the free-standard-delivery threshold.
- Expect standard delivery to be free and express delivery to add £6.99.

#### 1.19. should restore the original total when an applied coupon is removed

**File:** `tests/stackshop-coupon-remove.spec.ts`

- Apply SAVE10 and remove it.
- Expect the discount to be removed and the original total restored.

#### 1.20. should block checkout when the postcode format is invalid

**File:** `tests/stackshop-invalid-postcode.spec.ts`

- Enter an invalid postcode and continue.
- Expect validation feedback and remain on the Delivery step.

#### 1.21. should not place an order when payment fields are empty

**File:** `tests/stackshop-payment-required-fields.spec.ts`

- Submit Payment with required fields empty.
- Expect validation and no order confirmation.

#### 1.22. should create only one order after a repeated place-order action

**File:** `tests/stackshop-payment-idempotency.spec.ts`

- Trigger repeated submission of the payment action.
- Expect only one order to be created and shown in confirmation/order history.

#### 1.23. should keep an order Processing when cancellation is dismissed

**File:** `tests/stackshop-cancel-dismiss.spec.ts`

- Dismiss the cancellation confirmation dialog.
- Expect the order to remain Processing.

#### 1.24. should require authentication to view order history

**File:** `tests/stackshop-protected-orders.spec.ts`

- Open order history while signed out.
- Expect redirection to login rather than exposing order data.

#### 1.25. should not allow a basket quantity below one

**File:** `tests/stackshop-quantity-lower-bound.spec.ts`

- Set the basket quantity to 0 and commit the edit.
- Expect a quantity below 1 to be rejected or constrained to the minimum.
- **Known defect:** the current site retains quantity 0; this test is expected to fail until the application is fixed.

#### 1.26. should not apply the same coupon discount more than once

**File:** `tests/stackshop-coupon-repeat.spec.ts`

- Apply SAVE10 twice to the same basket.
- Expect one applied coupon and only one discount.
- **Known defect:** the current site shows two applied coupon entries; this test is expected to fail until duplicate application is prevented.
