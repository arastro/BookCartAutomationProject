import { test, expect } from '../../fixtures/master-fixture';
import {logger} from '../../utils/logger';

test.describe('Books categories', () => {
   test('Select a category with no associated books.', { tag: ['@ui', '@smoke'] }, async ({  
    homePage,
    navigateToApp
  }) => {
    logger.warn('▶️ TC-02: Select a category with no associated books');

    const emptyBookText ='No books found.';
    
    await homePage.findEmptyCategory();
    await homePage.verifyEmptyCategory(emptyBookText);
    
  });

});

