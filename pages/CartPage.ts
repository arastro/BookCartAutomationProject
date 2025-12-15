import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { logger } from '../utils/logger';

export class CartPage extends BasePage {
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.getByRole('button', { name: 'CheckOut' });
  }

  async clickCheckoutButton(): Promise<void> {
    logger.info('Clicking Checkout button');
    await this.checkoutButton.click();
  }

  async verifyRedirectToLoginPage(): Promise<void> {
    logger.info('Verifying redirect to login page for unauthenticated user');
    await this.page.waitForURL('**/login**');
    const currentUrl = this.page.url();
    logger.info(`Current URL after checkout attempt: ${currentUrl}`);
    expect(currentUrl).toContain('/login');
    expect(currentUrl).toContain('returnUrl');
  }
}
