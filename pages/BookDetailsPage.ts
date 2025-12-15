import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { logger } from '../utils/logger';

export class BookDetailsPage extends BasePage {
  readonly bookDetailsHeading: Locator;
  readonly bookImage: Locator;
  readonly bookTitle: Locator;
  readonly bookAuthor: Locator;
  readonly bookCategory: Locator;
  readonly bookPrice: Locator;
  readonly addToCartButton: Locator;
  readonly similarBooksSection: Locator;

  constructor(page: Page) {
    super(page);
    this.bookDetailsHeading = page.locator('text=Book Details');
    this.bookImage = page.locator('img[alt*="image"]').first();
    this.bookTitle = page.locator('table tbody tr').filter({ hasText: 'Title' }).locator('td').nth(1);
    this.bookAuthor = page.locator('table tbody tr').filter({ hasText: 'Author' }).locator('td').nth(1);
    this.bookCategory = page.locator('table tbody tr').filter({ hasText: 'Category' }).locator('td').nth(1);
    this.bookPrice = page.locator('table tbody tr').filter({ hasText: 'Price' }).locator('td').nth(1);
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' }).first();
    this.similarBooksSection = page.locator('text=Similar Books');
  }

  async getBookTitle(): Promise<string> {
    return await this.getText(this.bookTitle);
  }

  async getBookAuthor(): Promise<string> {
    return await this.getText(this.bookAuthor);
  }

  async getBookCategory(): Promise<string> {
    return await this.getText(this.bookCategory);
  }

  async getBookPrice(): Promise<string> {
    return await this.getText(this.bookPrice);
  }

  async isBookDetailsVisible(): Promise<boolean> {
    return await this.isVisible(this.bookDetailsHeading);
  }

  async isAddToCartButtonVisible(): Promise<boolean> {
    return await this.isVisible(this.addToCartButton);
  }

  async isSimilarBooksSectionVisible(): Promise<boolean> {
    return await this.isVisible(this.similarBooksSection);
  }

  async verifyBookDetails(expectedData: { Title: string; Author: string; Category: string; Price: number }): Promise<void> {
    
    logger.info('Starting book details verification');

    const pageTitle = await this.page.title();
    const isDetailsVisible = await this.isBookDetailsVisible();
    const actualTitle = await this.getBookTitle();
    const actualAuthor = await this.getBookAuthor();
    const actualCategory = await this.getBookCategory();
    const actualPrice = await this.getBookPrice();
    const priceNumber = parseFloat(actualPrice.replace('₹', ''));
    const isAddToCartVisible = await this.isAddToCartButtonVisible();
    const isSimilarBooksVisible = await this.isSimilarBooksSectionVisible();
    
    expect(pageTitle).toBe('Book Details');
    expect(isDetailsVisible).toBeTruthy();
    expect(actualTitle).toContain(expectedData.Title);
    expect(actualAuthor).toBe(expectedData.Author);
    expect(actualCategory).toBe(expectedData.Category);
    expect(priceNumber).toBeCloseTo(expectedData.Price, 2);
    expect(isAddToCartVisible).toBeTruthy();
    expect(isSimilarBooksVisible).toBeTruthy();
    
    logger.info('✅ Book details verification completed successfully');
  }
}