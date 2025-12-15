import { test, expect } from '../../fixtures/master-fixture';
import bookData from '../../test-data/booksInformation.json';
import {logger} from '../../utils/logger';

test.describe('Book search and details navigation', () => {

  test('TC-01: should display book details when searching by valid title', { tag: ['@ui', '@smoke'] }, async ({ 
    page,
    homePage, 
    detailsPage, 
    navigateToApp
  }) => {
    logger.warn('▶️ TC-01: should display book details when searching by valid title');
    
    const bookToSearch = bookData.Title;

    await homePage.searchBook(bookToSearch);
    await homePage.selectBookFromSearchResults(bookToSearch);
    await homePage.clickFirstBookResult();
    
    expect(page.url()).toContain('/books/details/');
    await detailsPage.verifyBookDetails(bookData);

  });
});
