import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.productNames = page.getByTestId('inventory-item-name');
    this.productPrices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByRole('combobox');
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

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  // Reads all prices on the page and turns them into numbers, e.g. '$7.99' -> 7.99
  async getPrices() {
    const priceTexts = await this.productPrices.allTextContents();
    return priceTexts.map((text) => Number(text.replace('$', '')));
  }
}