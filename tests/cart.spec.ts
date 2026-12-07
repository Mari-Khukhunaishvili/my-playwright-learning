import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { standardUser } from '../test-data/users';
import { backpack, bikeLight, boltTShirt } from '../test-data/products';

test.describe('Cart behavior', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);

    await expect(
      page,
      'Login in beforeEach should land on the inventory page'
    ).toHaveURL(/inventory/);
  });

  test('add product to cart shows badge 1', async () => {
    await inventoryPage.addProductToCart(backpack);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 1 after adding a product to cart'
    ).toHaveText('1');
  });

  test('remove product from cart hides badge', async () => {
    await inventoryPage.addProductToCart(backpack);

    // Badge appears first (so the "disappears" check below is meaningful)
    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 1 before removing the product'
    ).toHaveText('1');

    await inventoryPage.removeProductFromCart(backpack);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should disappear after removing product from cart'
    ).not.toBeVisible();
  });

  test('rapid add/remove cycles keep cart state consistent', async () => {
    // Cycle 1
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.removeProductFromCart(backpack);

    // Cycle 2
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.removeProductFromCart(backpack);

    // Final add
    await inventoryPage.addProductToCart(backpack);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 1 after several add/remove cycles'
    ).toHaveText('1');
  });

  test('product can be added only once (button switches to Remove)', async () => {
    // Observation: each product can be added to the cart only once.
    // After clicking 'Add to cart', the button turns into 'Remove'; there is no quantity option.
    await inventoryPage.addProductToCart(backpack);

    await expect(
      inventoryPage.cartBadge,
      'Product should be added to the cart'
    ).toHaveText('1');

    await expect(
      inventoryPage.addToCartButton(backpack),
      'Add to cart button should disappear after adding the product'
    ).not.toBeVisible();

    await expect(
      inventoryPage.removeButton(backpack),
      'Remove button should appear instead'
    ).toBeVisible();
  });

  test('cart badge updates correctly when adding and removing multiple products', async () => {
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.addProductToCart(bikeLight);
    await inventoryPage.addProductToCart(boltTShirt);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 3 items after adding 3 products to cart'
    ).toHaveText('3');

    await inventoryPage.removeProductFromCart(bikeLight);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 2 items after removing one product from cart'
    ).toHaveText('2');
  });

  test('cart updates correctly when adding two products and removing one', async () => {
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.addProductToCart(bikeLight);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 2 items after adding 2 products to cart'
    ).toHaveText('2');

    await inventoryPage.removeProductFromCart(bikeLight);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 1 item after removing one product from cart'
    ).toHaveText('1');

    await inventoryPage.openCart();

    await expect(
      cartPage.itemNames,
      'Cart should list only Backpack after removing Bike Light'
    ).toHaveText([backpack]);
  });

  test('cart persists after page refresh', async ({ page }) => {
    await inventoryPage.addProductToCart(backpack);

    await expect(
      inventoryPage.cartBadge,
      'Cart badge should show 1 item after adding a product to cart'
    ).toHaveText('1');

    await page.reload();

    await expect(
      inventoryPage.cartBadge,
      'Cart should persist after page refresh'
    ).toHaveText('1');
  });
});