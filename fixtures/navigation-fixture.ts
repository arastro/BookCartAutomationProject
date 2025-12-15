import { test as base } from '@playwright/test';


export type NavigationFixtures = {
  navigateToApp: void;
};

export const test = base.extend<NavigationFixtures>({
  navigateToApp: async ( { page }, use) => {
    await page.goto(process.env.QA_BASE_URL as string);
    await page.waitForLoadState('domcontentloaded');
    await use();
  }
});


export * from '@playwright/test';
