import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { standardUser } from '../test-data/users';
import { backpack } from '../test-data/products';
import { customer } from '../test-data/checkout';

test.describe('Checkout flow', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);

    await expect(
      page,
      'Login in beforeEach should land on the inventory page'
    ).toHaveURL(/inventory/);
  });

  test('user can complete checkout and see success message', async ({ page }) => {
    await test.step('Add product to cart and start checkout', async () => {
      await inventoryPage.addProductToCart(backpack);
      await inventoryPage.openCart();
      await cartPage.checkout();
    });

    await test.step('Fill in checkout information', async () => {
      await checkoutPage.fillInfo(customer.firstName, customer.lastName, customer.postalCode);

      await expect(
        page,
        'Continue should open the checkout overview page'
      ).toHaveURL(/checkout-step-two/);

      await expect(
        checkoutPage.itemNames,
        'Overview page should show the selected product'
      ).toHaveText([backpack]);
    });

    await test.step('Finish the order', async () => {
      await checkoutPage.finish();

      await expect(
        checkoutPage.successMessage,
        'Success message should appear after finishing the order'
      ).toHaveText('Thank you for your order!');
    });
  });
});