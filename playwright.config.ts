import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config({ path: `.env.${process.env.ENVIRONMENT || 'qa'}` });

export default defineConfig({
  testDir: './tests',
  retries: Number(process.env.RETRIES),
  workers: 1,
  timeout: 30 * 1000,
  
  use: {
    baseURL: process.env.QA_BASE_URL,
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },


  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    /*{
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/

  ],
});
