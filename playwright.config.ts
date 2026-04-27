// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    baseURL: 'http://74.225.23.147/tracker/login',
    headless: false,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    
  },

  projects: [

    // SETUP PROJECT (no storageState)
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    // MAIN PROJECT (uses storageState)
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'storageState.json', //  ONLY HERE
      },
      dependencies: ['setup'],
    },

  ],
});