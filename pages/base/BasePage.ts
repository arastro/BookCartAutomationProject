import { Page, Locator } from '@playwright/test';
import { logger } from '../../utils/logger';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string): Promise<void> {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  async waitForPageLoad(): Promise<void> {
    logger.debug('Waiting for page load (domcontentloaded)');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async waitForNetworkIdle(): Promise<void> {
    logger.debug('Waiting for network idle');
    await this.page.waitForLoadState('networkidle');
  }

  async click(locator: Locator): Promise<void> {
    logger.info(`Clicking on element`);
    await locator.click();
  }

  async fill(locator: Locator, text: string): Promise<void> {
    logger.info(`Filling element with text: ${text}`);
    await locator.fill(text);
  }

  async getText(locator: Locator): Promise<string> {
    const text = await locator.textContent() || '';
    logger.debug(`Retrieved text: ${text}`);
    return text;
  }

  async isVisible(locator: Locator): Promise<boolean> {
    const visible = await locator.isVisible();
    return visible;
  }
}