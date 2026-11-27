import { type Locator, type Page } from '@playwright/test';

export class StackShopHeader {
  readonly basketLink: Locator;

  constructor(private readonly page: Page) {
    this.basketLink = page.getByTestId('nav-basket');
  }

  async openBasket(): Promise<void> {
    await this.basketLink.click();
  }
}

export class StackShopProductsPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/apps/stackshop/');
  }

  productCard(name: string): Locator {
    return this.page.getByRole('article').filter({ hasText: name });
  }

  async addToBasket(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Add to basket' }).click();
  }

  async openProduct(name: string): Promise<void> {
    await this.productCard(name).getByRole('link', { name }).click();
  }
}

export class StackShopBasketPage {
  readonly summary: Locator;

  constructor(private readonly page: Page) {
    this.summary = page.getByRole('complementary', { name: 'Order summary' });
  }

  itemRow(name: string): Locator {
    return this.page.getByRole('row').filter({ hasText: name });
  }

  quantity(name: string): Locator {
    return this.page.getByRole('spinbutton', { name: `Quantity for ${name}` });
  }

  async openCheckout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Checkout' }).click();
    await this.page.waitForURL(/\/(login|checkout)\.html/);
  }
}

export class StackShopLoginPage {
  constructor(private readonly page: Page) {}

  async signIn(email: string, password: string): Promise<void> {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Log in' }).click();
    await this.page.getByRole('heading', { name: 'Checkout' }).waitFor({ state: 'visible' });
  }
}

export class StackShopCheckoutPage {
  constructor(private readonly page: Page) {}

  async enterDeliveryAddress(address: string, city: string, postcode: string): Promise<void> {
    await this.page.getByLabel('Address').fill(address);
    await this.page.getByLabel('Town or city').fill(city);
    await this.page.getByLabel('Postcode').fill(postcode);
  }

  async continueToPayment(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue to payment' }).click();
    await this.page.waitForURL(/\/payment\.html$/);
  }
}

export class StackShopPaymentPage {
  readonly summary: Locator;

  constructor(private readonly page: Page) {
    this.summary = page.getByRole('complementary', { name: 'Order summary' });
  }

  async fillCard(
    cardNumber: string,
    expiry: string,
    cvv: string,
    cardholder = 'Alex Tester',
  ): Promise<void> {
    await this.page.getByLabel('Name on card').fill(cardholder);
    await this.page.getByLabel('Card number').fill(cardNumber);
    await this.page.getByLabel('Expiry (MM/YY)').fill(expiry);
    await this.page.getByLabel('CVV').fill(cvv);
  }

  async placeOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Place order' }).click();
  }
}

export class StackShopConfirmationPage {
  readonly heading: Locator;
  readonly items: Locator;
  readonly deliveryAndPayment: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Thank you, your order is placed' });
    this.items = page.getByRole('region', { name: 'Your items' });
    this.deliveryAndPayment = page.getByRole('region', { name: 'Delivery and payment' });
  }

  async readOrderNumber(): Promise<string> {
    const orderNumber = await this.page.getByText(/^SS-\d+$/).textContent();
    if (!orderNumber) {
      throw new Error('Order confirmation did not include an order number.');
    }
    return orderNumber;
  }
}

export class StackShopOrdersPage {
  constructor(private readonly page: Page) {}

  async openFromConfirmation(): Promise<void> {
    await this.page.getByTestId('view-orders').click();
  }

  order(orderNumber: string): Locator {
    return this.page.getByRole('article').filter({
      has: this.page.getByRole('heading', { name: orderNumber, exact: true }),
    });
  }
}
