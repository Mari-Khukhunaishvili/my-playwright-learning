# Final Project — SauceDemo Playwright Test Suite (Track A)

## Target Application
SauceDemo: https://www.saucedemo.com

This project contains end-to-end automated tests using Playwright for the SauceDemo application. The tests cover authentication, cart functionality, checkout flow, and product sorting. They use the Page Object Model (POM).

## Covered User Journey
Login → product selection → cart → checkout (plus product sorting)

---

## Test Cases

### 1. Valid User Login
- User navigates to the login page
- User enters valid credentials:
  - Username: `standard_user`
  - Password: `secret_sauce`
- User clicks the login button
- Expected result: User is successfully redirected to the inventory page

---

### 2. Locked-Out User Login (Negative Case)
- User navigates to the login page
- User enters credentials:
  - Username: `locked_out_user`
  - Password: `secret_sauce`
- User clicks the login button
- Expected result:
  - Login is rejected
  - Error message is displayed:
    "Epic sadface: Sorry, this user has been locked out."

---

### 3. Empty Login Form Validation
- User navigates to the login page
- User clicks the login button without entering any credentials
- Expected result:
  - Error message contains: "Username is required"

---

### 4. Add Two Products and Remove One
- User logs in with valid credentials
- User adds two different products to the cart
- User removes one product
- Expected result:
  - After adding: cart badge displays count `2`
  - After removing: cart badge updates to `1`
  - Cart page lists only the remaining product

---

### 5. Complete Checkout Flow (End-to-End)
- User logs in with valid credentials
- User adds a product to the cart
- User navigates to the cart page
- User clicks "Checkout"
- User fills in checkout information:
  - First Name
  - Last Name
  - Zip Code
- User clicks "Continue" and sees the checkout overview page with the selected product
- User clicks "Finish"
- Expected result:
  - Order is completed successfully
  - Success message is displayed:
    "Thank you for your order!"

---

### 6. Product Sorting Validation
- User logs in with valid credentials
- User opens the product sorting dropdown
- User selects "Price (low to high)"
- Expected result:
  - Before sorting, "Sauce Labs Backpack" is shown first
  - After sorting, the cheapest product ("Sauce Labs Onesie") is shown first
  - All product prices are displayed in ascending order

---

## Additional Tests

- Wrong password shows "Username and password do not match" error
- Missing password shows "Password is required" error
- Missing username shows "Username is required" error
- Adding one product shows cart badge `1`
- Removing the only product hides the cart badge
- Rapid add/remove cycles keep the cart badge correct
- A product can be added only once (button switches to "Remove")
- Adding 3 products and removing 1 updates the cart badge from `3` to `2`
- Cart badge stays after page refresh

---

## Project Structure

- `pages/` — Page Object classes: `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`
- `tests/` — final project specs: `login.spec.ts`, `cart.spec.ts`, `checkout.spec.ts`, `sorting.spec.ts`
- `test-data/` — test data: `users.ts`, `products.ts`, `checkout.ts`
- `playwright.config.ts` — configuration (base URL, `testIdAttribute: 'data-test'`, HTML reporter)

Other files (`broken-tests.spec.ts`, `practice-locators.spec.ts`, `example.spec.ts`, `my-first.spec.ts`, `login-practice.spec.ts`, `test-data.ts`, `playground.ts`, `learning-notes.md`) are practice work from earlier weeks of the course and are not part of the final project.

---

## How to Run

```bash
npm install
npx playwright install
npx playwright test --project=chromium
npx playwright show-report
```

To run only the final project tests (15 tests):

```bash
npx playwright test tests/login.spec.ts tests/cart.spec.ts tests/checkout.spec.ts tests/sorting.spec.ts --project=chromium
```

---

## Notes

- Page Objects contain locators and user actions; assertions stay in the tests
- No hard waits (`waitForTimeout`) are used; tests rely on web-first assertions
- Tests use semantic locators (`getByRole`, `getByTestId`, `getByPlaceholder`)
- Test data is stored separately from test logic (`test-data/`)
- Every assertion has a failure message
- The checkout test uses `test.step` for a readable HTML report

---

## Known Limitations

- Tests were run and verified on Chromium only.
- The suite covers only the selected user journey with `standard_user`. Other SauceDemo users (for example `problem_user`, `performance_glitch_user`) are not covered.
- It does not cover all possible edge cases.
- SauceDemo is a public demo site. If it responds slowly, `page.goto` can hit the 30-second test timeout. Re-running the tests usually solves it.