import { type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly cartHeading: Locator;
  readonly cartTotal: Locator;
  readonly emptyCartMessage: Locator;
  readonly emptyCartError: Locator;
  readonly proceedButton: Locator;
  readonly step1Indicator: Locator;
  readonly step2Indicator: Locator;
  readonly fullNameInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartHeading = page.getByRole('heading', { name: /^Cart/ });
    this.cartTotal = page.locator('#cart-total');
    this.emptyCartMessage = page.getByText('Cart is empty');
    this.emptyCartError = page.getByText('Add at least one item to continue.');
    this.proceedButton = page.getByRole('button', { name: /Proceed to Delivery/ });
    this.step1Indicator = page.getByText('1 — Products');
    this.step2Indicator = page.getByText('2 — Details');
    this.fullNameInput = page.locator('#checkout-name');
  }

  async goto(): Promise<void> {
    await this.page.goto('');
    await this.proceedButton.scrollIntoViewIfNeeded();
  }

  private productCard(productName: string): Locator {
    return this.page.locator('.product-card-item').filter({ hasText: productName });
  }

  async addProduct(productName: string, quantity = 1): Promise<void> {
    const card = this.productCard(productName);
    await card.getByRole('spinbutton').fill(String(quantity));
    await card.getByRole('button', { name: 'Add' }).click();
  }

  async proceedToDelivery(): Promise<void> {
    await this.proceedButton.click();
  }
}
