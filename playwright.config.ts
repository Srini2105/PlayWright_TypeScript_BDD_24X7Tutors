import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { env, type BrowserName } from './config/env';

const deviceFor: Record<BrowserName, string> = {
  chromium: 'Desktop Chrome',
  firefox: 'Desktop Firefox',
  webkit: 'Desktop Safari',
};

// bddgen turns each .feature file into a Playwright test file in .features-gen/.
const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['src/fixtures/fixtures.ts', 'src/steps/**/*.ts'],
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    viewport: env.viewport,
    screenshot: 'only-on-failure',
    trace: env.traceMode,
    video: env.videoMode,
  },

  // One project per browser in the BROWSER setting (default: chromium only).
  // Browsers are Playwright's own downloads: run `npm run browsers:install` once.
  projects: env.browsers.map((browser) => ({
    name: browser,
    use: { ...devices[deviceFor[browser]], viewport: env.viewport },
  })),
});
