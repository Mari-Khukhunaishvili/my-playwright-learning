import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { standardUser } from '../test-data/users';
import { backpack, onesie } from '../test-data/products';

test.describe('Product sorting', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);

    await expect(
      page,
      'Login in beforeEach should land on the inventory page'
    ).toHaveURL(/inventory/);
  });

  test('sorting price low to high shows prices in ascending order', async () => {
    // Before sorting: default order shows Backpack first
    await expect(
      inventoryPage.productNames.first(),
      'Default sort should show Backpack first'
    ).toHaveText(backpack);

    await inventoryPage.sortBy('Price (low to high)');

    // Web-first check: waits until the list has re-sorted
    await expect(
      inventoryPage.productNames.first(),
      'Cheapest product should be first after sorting low to high'
    ).toHaveText(onesie);

    const prices = await inventoryPage.getPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(
      prices,
      'Prices should be in ascending order after sorting low to high'
    ).toEqual(sortedPrices);
  });
});