import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly itemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemNames = page.getByTestId('inventory-item-name');
  }
}