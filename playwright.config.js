// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });
export default defineConfig({

  testDir: './tests',
  timeout:30*1000,
  reporter:'html',
  use: {
    browserName:'chromium',
    headless : false,
    screenshot:'on',
    trace:'retain-on-failure',
  },
 

});
