import { test, expect } from '../../fixtures/master-fixture'; 
import {logger} from '../../utils/logger';

test.describe('Checkout', () => {

  test('TC-04: Prevent checkout for unauthenticated users', { tag: ['@ui', '@regression'] }, async ({ 
    page,
    homePage, 
    cartPage,
    navigateToApp
  }) => {
    logger.warn('▶️ TC-04: Prevent checkout for unauthenticated users');
    
    await homePage.clickAddToCartButton();
    await homePage.clickShoppingCartButton();
    await cartPage.clickCheckoutButton();
    await cartPage.verifyRedirectToLoginPage();

  });
});