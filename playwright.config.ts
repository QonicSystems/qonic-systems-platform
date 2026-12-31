import { defineConfig } from '@playwright/test'
const baseURL = 'http://127.0.0.1:3127'
export default defineConfig({
  testDir: 'tests',
  workers: 2,
  timeout: 45000,
  reporter: 'list',
  use: { baseURL, reducedMotion: 'reduce', trace: 'retain-on-failure' },
  webServer: {
    command: 'node .next/standalone/server.js',
    url: baseURL,
    reuseExistingServer: false,
    env: { PORT: '3127', HOSTNAME: '127.0.0.1', CONSULTATION_PREVIEW: '1' },
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } } },
    {
      name: 'phone',
      use: {
        browserName: 'webkit',
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
    },
  ],
})
