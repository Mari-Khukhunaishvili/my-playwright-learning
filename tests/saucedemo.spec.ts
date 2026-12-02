// SauceDemo test suite – final project (Track A)
// Two groups: login page tests (logged out) and authenticated user flow (logged in)
import { test, expect } from '@playwright/test';

// Outer group: wraps all SauceDemo tests under one name.
// It has no beforeEach. Each inner group has its own setup.
test.describe('SauceDemo', () => {

  // -----------------------------
  // LOGIN PAGE (NO AUTH)
  // Tests start logged out: beforeEach only opens the login page
  // -----------------------------
  test.describe('Login page validation', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto('/');
    });

    test('successful login redirects to inventory page', async ({ page }) => {

      await page.getByTestId('username').fill('standard_user');
      await page.getByTestId('password').fill('secret_sauce');

      await page.getByRole('button', { name: 'Login' }).click();

      await expect(
        page,
        'User should be redirected to inventory page after successful login'
      ).toHaveURL(/inventory/);
    });

    test('invalid login shows error message', async ({ page }) => {

      await page.getByTestId('username').fill('standard_user');
      await page.getByTestId('password').fill('wrong_password');

      await page.getByRole('button', { name: 'Login' }).click();

      await expect(
        page.getByTestId('error'),
        'Error should explain that credentials are wrong'
      ).toContainText('Username and password do not match');

      await expect(
        page,
        'User should stay on the login page after a failed login'
      ).not.toHaveURL(/inventory/);
    });


    test('locked user shows locked out error message', async ({ page }) => {

      await page.getByTestId('username').fill('locked_out_user');

      await page.getByTestId('password').fill('secret_sauce');

      await page.getByRole('button', { name: 'Login' }).click();

      await expect(
        page.getByTestId('error'),
        'Locked out user should see the correct error message'
      ).toHaveText(
        'Epic sadface: Sorry, this user has been locked out.'
      );
      await expect(
        page,
        'Locked out user should stay on the login page'
      ).not.toHaveURL(/inventory/);
    });

    test('empty form shows username required error', async ({ page }) => {
      await page.getByRole('button', { name: 'Login' }).click();

      const error = page.getByTestId('error');
      await expect(error, 'Error should be shown').toBeVisible();
      await expect(
        error,
        'Empty form should ask for username first'
      ).toContainText('Username is required');
    });

    test('missing password shows password required error', async ({ page }) => {
      await page.getByTestId('username').fill('standard_user');
      await page.getByRole('button', { name: 'Login' }).click();

      const error = page.getByTestId('error');
      await expect(error, 'Error should be shown').toBeVisible();
      await expect(
        error,
        'Only username filled: should ask for password'
      ).toContainText('Password is required');
    });

    test('missing username shows username required error', async ({ page }) => {
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByRole('button', { name: 'Login' }).click();

      const error = page.getByTestId('error');
      await expect(error, 'Error should be shown').toBeVisible();
      await expect(
        error,
        'Only password filled: should ask for username'
      ).toContainText('Username is required');
    });
  });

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

    test('add product to cart shows badge 1', async ({ page }) => {

      // Act: add product to cart
      await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

      // Assert: cart badge shows 1
      await expect(
        page.getByTestId('shopping-cart-badge'),
        'Cart badge should show 1 after adding a product to cart'
      ).toHaveText('1');
    });

    test('remove product from cart hides badge', async ({ page }) => {
      const cartBadge = page.getByTestId('shopping-cart-badge');

      // Act 1: add product
      await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

      // Assert: badge appears first (so the "disappears" check below is meaningful)
      await expect(
        cartBadge,
        'Cart badge should show 1 before removing the product'
      ).toHaveText('1');

      // Act 2: remove product
      await page.getByTestId('remove-sauce-labs-backpack').click();

      // Assert: cart badge disappears
      await expect(
        cartBadge,
        'Cart badge should disappear after removing product from cart'
      ).not.toBeVisible();
    });

    test('rapid add remove cycles keep cart state consistent', async ({ page }) => {
      const addButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
      const removeButton = page.getByTestId('remove-sauce-labs-backpack');

      // Cycle 1
      await addButton.click();
      await removeButton.click();

      // Cycle 2
      await addButton.click();
      await removeButton.click();

      // Final add
      await addButton.click();

      await expect(
        page.getByTestId('shopping-cart-badge'),
        'Cart badge should show 1 after several add/remove cycles'
      ).toHaveText('1');
    });

    test('product can be added only once (button switches to Remove)', async ({ page }) => {
      // Observation: each product can be added to the cart only once.
      // After clicking 'Add to cart', the button turns into 'Remove'; there is no quantity option.
      const addButton = page.getByTestId('add-to-cart-sauce-labs-backpack');

      await addButton.click();

      await expect(
        page.getByTestId('shopping-cart-badge'),
        'Product should be added to the cart'
      ).toHaveText('1');

      await expect(
        addButton,
        'Add to cart button should disappear after adding the product'
      ).not.toBeVisible();

      await expect(
        page.getByTestId('remove-sauce-labs-backpack'),
        'Remove button should appear instead'
      ).toBeVisible();
    });

    test('cart badge updates correctly when adding and removing multiple products', async ({ page }) => {
      const cartBadge = page.getByTestId('shopping-cart-badge');

      // Act: add 3 different products
      await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await page.getByTestId('add-to-cart-sauce-labs-bolt-t-shirt').click();

      // Assert: badge shows 3
      await expect(
        cartBadge,
        'Cart badge should show 3 items after adding 3 products to cart'
      ).toHaveText('3');

      // Act: remove 1 product
      await page.getByTestId('remove-sauce-labs-bike-light').click();

      // Assert: badge shows 2
      await expect(
        cartBadge,
        'Cart badge should show 2 items after removing one product from cart'
      ).toHaveText('2');
    });

    test('cart updates correctly when adding two products and removing one', async ({ page }) => {
      const cartBadge = page.getByTestId('shopping-cart-badge');

      // Act: add 2 different products
      await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();

      // Assert: badge shows 2
      await expect(
        cartBadge,
        'Cart badge should show 2 items after adding 2 products to cart'
      ).toHaveText('2');

      // Act: remove 1 product
      await page.getByTestId('remove-sauce-labs-bike-light').click();

      // Assert: badge shows 1
      await expect(
        cartBadge,
        'Cart badge should show 1 item after removing one product from cart'
      ).toHaveText('1');

      // Act: open the cart page
      await page.getByTestId('shopping-cart-link').click();

      // Assert: cart lists only the remaining product
      await expect(
        page.getByTestId('inventory-item-name'),
        'Cart should list only Backpack after removing Bike Light'
      ).toHaveText(['Sauce Labs Backpack']);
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

    test('cart persists after page refresh', async ({ page }) => {
      const cartBadge = page.getByTestId('shopping-cart-badge');

      // Act: add product to cart
      await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

      // Assert: cart shows 1 item
      await expect(
        cartBadge,
        'Cart badge should show 1 item after adding a product to cart'
      ).toHaveText('1');

      // Act: refresh page
      await page.reload();

      // Assert: cart still shows 1 item after refresh
      await expect(
        cartBadge,
        'Cart should persist after page refresh'
      ).toHaveText('1');
    });
  });
});


