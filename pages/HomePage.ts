import { Page, Locator,expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { logger } from '../utils/logger';

export class BookCartHomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchResults: Locator;
  readonly bookCards: Locator;
  readonly firstBookTitleLink: Locator;
  readonly searchOption: Locator;
  readonly categoriesList:Locator;
  readonly booksNotFoundText: Locator;
  readonly loginButton: Locator;
  readonly addToCartButton: Locator;
  readonly shoppingCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByRole('combobox', { name: 'search' });
    this.searchResults = page.getByRole('listbox');
    this.bookCards = page.locator('.mat-mdc-card');
    this.firstBookTitleLink = page.getByRole('link', { name: 'Book title' }).first();
    this.searchOption = page.getByRole('option');
    this.categoriesList = page.locator('mat-list-item.mat-mdc-list-item');
    this.booksNotFoundText = page.locator('text=No books found.');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' }).first();
    this.shoppingCartButton = page.getByRole('button').filter({ hasText: 'shopping_cart' }).first();
  }

  async searchBook(bookName: string): Promise<void> {
    logger.info(`Searching for book: ${bookName}`);
    await this.fill(this.searchInput, bookName);
  }

  async selectBookFromSearchResults(bookName: string): Promise<void> {
    logger.info(`Selecting book from search results: ${bookName}`);
    await this.searchOption.filter({ hasText: bookName }).click();
  }

  async getSearchInputValue(): Promise<string> {
    const value = await this.searchInput.inputValue();
    logger.debug(`Search input value: ${value}`);
    return value;
  }

  async clickFirstBookResult(): Promise<void> {
    logger.info('Clicking on first book result');
    await this.firstBookTitleLink.click();
  }

  async findEmptyCategory(): Promise<void> {
    logger.info('Iterating through categories to find an empty one');
    const categories = await this.categoriesList.all();
    
    for (let i = 0; i < categories.length; i++) {
      const categoryText = await categories[i].textContent();
      logger.info(`Clicking on category: ${categoryText?.trim()}`);
      await categories[i].click();
      await this.page.waitForTimeout(500);
      
      const isVisible = await this.booksNotFoundText.isVisible();
      if (isVisible) {
        logger.info(`Empty category found: ${categoryText?.trim()}`);
        break;
      }
    }
  }
  
  async verifyEmptyCategory(expectedText:string): Promise<void>{
    logger.info('Verifying empty category');
    expect(this.booksNotFoundText).toHaveText(expectedText);
  }

  async clickLoginButton(): Promise<void> {
    logger.info('Clicking Login Button');
    await this.loginButton.click();
  }

  async clickAddToCartButton(): Promise<void> {
    logger.info('Clicking Add to Cart button');
    await this.addToCartButton.click();
  }

  async clickShoppingCartButton(): Promise<void> {
    logger.info('Clicking Shopping Cart button');
    await this.shoppingCartButton.click();
  }

}