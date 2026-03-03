import dotenv from 'dotenv';
dotenv.config();
import { defineConfig, devices } from '@playwright/test';
import dev from './config/dev.env.js';
import stage from './config/stage.env.js';
import prod from './config/prod.env.js';
import sale from './config/sale.env.js'

const ENV = process.env.TEST_ENV || 'dev';

const envConfig = {
  dev: dev,
  stage: stage,
  prod: prod,
  sale:sale
}[ENV];

// const envConfig = configs[ENV] || dev;

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 2,
  reporter: 'html',

  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    baseURL: envConfig.baseURL,
    storageState: 'playwright/.auth/user.json',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ]
});