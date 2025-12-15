import { test as base } from '@playwright/test';
import { BookCartHomePage } from '../pages/HomePage';
import { BookDetailsPage } from '../pages/BookDetailsPage';
import {LoginPage} from '../pages/LoginPage';
import {RegistrationPage} from '../pages/RegistrationPage';
import {CartPage} from '../pages/CartPage';
import {CheckoutPage} from '../pages/CheckoutPage';
import {OrderConfirmationPage} from '../pages/OrderConfirmationPage';


type BookCartFixtures = {
  homePage: BookCartHomePage;
  detailsPage: BookDetailsPage;
  loginPage: LoginPage;
  registrationPage: RegistrationPage;
  cartPage:CartPage;
  checkoutPage:CheckoutPage;
  orderConfirmationPage:OrderConfirmationPage;
};

export const test = base.extend<BookCartFixtures> ({
  
  homePage: async ( { page }, use) => {
    const homePage = new BookCartHomePage(page);
    await use(homePage);
  },

  detailsPage: async ({ page }, use) => {
    const detailsPage = new BookDetailsPage(page);
    await use(detailsPage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);
    await use(registrationPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  orderConfirmationPage: async ({ page }, use) => {
    const orderConfirmationPage = new OrderConfirmationPage(page);
    await use(orderConfirmationPage);
  }

});

export * from '@playwright/test';

