import { type Page } from '@playwright/test';
import {
  StackShopBasketPage,
  StackShopCheckoutPage,
  StackShopConfirmationPage,
  StackShopHeader,
  StackShopLoginPage,
  StackShopPaymentPage,
  StackShopProductsPage,
} from '../../pages/stackshop/StackShopPages';

export async function prepareGreenBuildMugPayment(page: Page): Promise<void> {
  const products = new StackShopProductsPage(page);
  const basket = new StackShopBasketPage(page);
  const checkout = new StackShopCheckoutPage(page);

  await products.goto();
  await products.addToBasket('Green Build Mug');
  await new StackShopHeader(page).openBasket();
  await basket.openCheckout();
  await new StackShopLoginPage(page).signIn('alex@stackshop.test', 'Password123!');
  await checkout.enterDeliveryAddress('10 Test Street', 'London', 'AB1 2CD');
  await checkout.continueToPayment();
}

export async function placeSuccessfulGreenBuildMugOrder(page: Page): Promise<string> {
  await prepareGreenBuildMugPayment(page);
  const payment = new StackShopPaymentPage(page);
  await payment.fillCard('4242 4242 4242 4242', '12/29', '123');
  await payment.placeOrder();
  return new StackShopConfirmationPage(page).readOrderNumber();
}
