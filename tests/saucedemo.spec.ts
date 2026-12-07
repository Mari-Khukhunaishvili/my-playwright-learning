// SauceDemo test suite – final project (Track A)
// Checkout and sorting tests. Login tests: login.spec.ts, cart tests: cart.spec.ts
import { test, expect } from '@playwright/test';

// Outer group: wraps all SauceDemo tests under one name.
// It has no beforeEach. Each inner group has its own setup.
test.describe('SauceDemo', () => {
  
  // -----------------------------
  // AUTHENTICATED USER FLOW
  // Tests start logged in: beforeEach opens the page and logs in
  // -----------------------------
  test.describe('Authenticated user flow', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto('/');

      await page.getByTestId('username').fill('standard_user');
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByRole('button', { name: 'Login' }).click();

      await expect(
        page,
        'Login in beforeEach should land on the inventory page'
      ).toHaveURL(/inventory/);
    });

    test('user can complete checkout and see success message', async ({ page }) => {
      // Act: add a product and open the cart
      await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
      await page.getByTestId('shopping-cart-link').click();

      // Act: start checkout
      await page.getByRole('button', { name: 'Checkout' }).click();

      // Act: fill in checkout information
      await page.getByTestId('firstName').fill('Test');
      await page.getByTestId('lastName').fill('User');
      await page.getByTestId('postalCode').fill('12345');
      await page.getByRole('button', { name: 'Continue' }).click();

      // Assert: checkout overview page is shown
      await expect(
        page,
        'Continue should open the checkout overview page'
      ).toHaveURL(/checkout-step-two/);

      // Act: finish the order
      await page.getByRole('button', { name: 'Finish' }).click();

      // Assert: success message is shown
      await expect(
        page.getByTestId('complete-header'),
        'Success message should appear after finishing the order'
      ).toHaveText('Thank you for your order!');
    });

    test('sorting price low to high puts cheapest product first', async ({ page }) => {
      const firstProductName = page.getByTestId('inventory-item-name').first();

      // Step 1: check the first product before sorting
      await expect(
        firstProductName,
        'Default sort should show Backpack first'
      ).toHaveText('Sauce Labs Backpack');

      // Step 2: sort by price, low to high
      await page.getByRole('combobox').selectOption('Price (low to high)');

      // Step 3: check the first product after sorting
      await expect(
        firstProductName,
        'Cheapest product should be first after sorting low to high'
      ).toHaveText('Sauce Labs Onesie');
    });
  });
});


