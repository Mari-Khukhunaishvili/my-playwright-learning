# Final Project Plan — SauceDemo (Track A)

## Target Application
SauceDemo: https://www.saucedemo.com

This project contains end-to-end automated tests using Playwright for the SauceDemo application. The tests cover authentication, cart functionality, and checkout flow.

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
- User clicks "Continue" and sees the checkout overview page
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

---

## Additional Tests (already implemented)

- Wrong password shows "Username and password do not match" error
- Missing password shows "Password is required" error
- Missing username shows "Username is required" error
- Adding one product shows cart badge `1`
- Removing the only product hides the cart badge
- Rapid add/remove cycles keep the cart badge correct
- A product can be added only once (button switches to "Remove")
- Adding 3 products and removing 1 updates the cart badge from `3` to `2`
- Cart badge stays after page refresh