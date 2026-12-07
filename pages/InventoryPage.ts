import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  // Locators for one product's buttons (used by the methods below and by assertions in tests)
  addToCartButton(productName: string) {
    return this.inventoryItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' });
  }

  removeButton(productName: string) {
    return this.inventoryItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' });
  }

  async addProductToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  async removeProductFromCart(productName: string) {
    await this.removeButton(productName).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}