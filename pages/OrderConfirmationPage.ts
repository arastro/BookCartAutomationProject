import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { logger } from '../utils/logger';

export class OrderConfirmationPage extends BasePage {
  readonly myOrdersTitle: Locator;
  readonly searchInput: Locator;
  readonly ordersTable: Locator;
  readonly orderIdCells: Locator;
  readonly orderedOnCells: Locator;
  readonly orderTotalCells: Locator;
  readonly orderDetailsTable: Locator;
  readonly bookTitleLinks: Locator;
  readonly itemsPerPageDropdown: Locator;
  readonly previousPageButton: Locator;
  readonly nextPageButton: Locator;

  constructor(page: Page) {
    super(page);
    this.myOrdersTitle = page.locator('text=My Orders');
    this.searchInput = page.getByRole('textbox', { name: 'Search' });
    this.ordersTable = page.locator('table').first();
    this.orderIdCells = this.ordersTable.locator('tbody > tr').filter({ hasNot: page.locator('table') }).last().locator('td').first();
    this.orderedOnCells = this.ordersTable.locator('tbody > tr').filter({ hasNot: page.locator('table') }).last().locator('td').nth(1);
    this.orderTotalCells = this.ordersTable.locator('tbody > tr').filter({ hasNot: page.locator('table') }).last().locator('td').nth(2);
    this.orderDetailsTable = page.locator('table').nth(1);
    this.bookTitleLinks = page.locator('table').nth(1).locator('tbody a');
    this.itemsPerPageDropdown = page.getByRole('combobox', { name: 'Items per page:' });
    this.previousPageButton = page.getByRole('button', { name: 'Previous page' });
    this.nextPageButton = page.getByRole('button', { name: 'Next page' });
  }

  async getFirstOrderId(): Promise<string> {
    logger.info('Getting first order ID');
    
    await this.page.waitForSelector('th:has-text("Order Id")', { state: 'visible' });
    await this.page.waitForTimeout(500);
    
    const orderIdPattern = /^\d{3}-\d{6}$/;
    const allCells = await this.page.locator('table tbody td').all();
    
    for (const cell of allCells) {
      const text = await cell.textContent();
      const cleanText = text?.trim() || '';
      
      if (orderIdPattern.test(cleanText)) {
        logger.info(`Order ID found: ${cleanText}`);
        return cleanText;
      }
    }
    
    throw new Error('No valid order ID found matching pattern XXX-XXXXXX');
  }
 
}
