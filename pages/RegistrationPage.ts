import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { logger } from '../utils/logger';

interface userRegistration{

}

export class RegistrationPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly maleRadioButton: Locator;
  readonly femaleRadioButton: Locator;
  readonly registerButton: Locator;
  readonly loginButton: Locator;
  readonly passwordValidationMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByRole('textbox', { name: 'First name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last name' });
    this.usernameInput = page.getByRole('textbox', { name: 'User name' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' }).first();
    this.confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password' });
    this.maleRadioButton = page.getByRole('radio', { name: 'Male' });
    this.femaleRadioButton = page.getByRole('radio', { name: 'Female' });
    this.registerButton = page.getByRole('button', { name: 'Register' }).last();
    this.loginButton = page.getByRole('button', { name: 'Login' }).last();
    this.passwordValidationMessage = page.locator('mat-error');
  }

  async fillFirstName(firstName: string): Promise<void> {
    logger.info(`Filling first name: ${firstName}`);
    await this.fill(this.firstNameInput, firstName);
  }

  async fillLastName(lastName: string): Promise<void> {
    logger.info(`Filling last name: ${lastName}`);
    await this.fill(this.lastNameInput, lastName);
  }

  async fillUsername(username: string): Promise<void> {
    logger.info(`Filling username: ${username}`);
    await this.fill(this.usernameInput, username);
  }

  async fillPassword(password: string): Promise<void> {
    logger.info(`Filling password: ${password}`);
    await this.fill(this.passwordInput, password);
    await this.passwordInput.blur();
  }

  async fillConfirmPassword(confirmPassword: string): Promise<void> {
    logger.info(`Filling confirm password: ${confirmPassword}`);
    await this.fill(this.confirmPasswordInput, confirmPassword);
  }

  async passwordMessageValidation(expectedText: string): Promise<void> {
    logger.info('Checking if password validation message is visible');
    await this.passwordValidationMessage.isVisible();
    await expect(this.passwordValidationMessage).toHaveText(expectedText);
    
  }

  async passwordMessageNotVisible(): Promise<void> {
    logger.info('Checking if password validation message is not visible');
    await expect(this.passwordValidationMessage).toBeHidden();
  }


}
