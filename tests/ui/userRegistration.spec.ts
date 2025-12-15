import { test, expect } from '../../fixtures/master-fixture';
import bookData from '../../test-data/registrationUser.json';
import {logger} from '../../utils/logger';


test.describe('Validate User Registration', () => {

  test('TC-03: Validate minimum password length at registration', { tag: ['@ui', '@smoke', '@regression'] }, async ({ 
    page,
    homePage, 
    loginPage,
    registrationPage, 
    navigateToApp
  }) => {
    logger.warn('▶️ TC-03: should display book details when searching by valid title');

    await homePage.clickLoginButton();
    await loginPage.clickRegistrationButton();
    await registrationPage.fillPassword('Error');
    await registrationPage.passwordMessageValidation(bookData.errorMessage);
    await registrationPage.fillPassword(bookData.password);
    

  });
});
