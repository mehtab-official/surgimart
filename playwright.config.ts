import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  retries: 0,
  timeout: 30_000,
  expect: { timeout: 8_000 },
  reporter: [['list']],
  outputDir: '/tmp/playwright-artifacts',

  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'off',
    video: 'off',
    trace: 'off',
  },

  projects: [
    { name: 'chrome', use: { channel: 'chrome' } },
  ],
})
