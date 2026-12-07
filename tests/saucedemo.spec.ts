// SauceDemo test suite – final project (Track A)
// Sorting test (Ticket 4). Login: login.spec.ts, cart: cart.spec.ts, checkout: checkout.spec.ts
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


