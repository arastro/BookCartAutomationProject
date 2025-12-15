import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { logger } from '../utils/logger';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;

  readonly usernameInputLogin: Locator;
  readonly passwordInputLogin: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.usernameInputLogin = page.getByPlaceholder('Username');
    this.passwordInputLogin = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' }).last();
  }

  async clickRegistrationButton(): Promise<void> {
    logger.info('Clicking Register Button');
    await this.registerButton.click();
  }

  async login(userName: string, psw: string): Promise<void> {
    await this.usernameInputLogin.fill(userName);
    await this.passwordInputLogin.fill(psw);
    await this.loginButton.click();
  }
}
