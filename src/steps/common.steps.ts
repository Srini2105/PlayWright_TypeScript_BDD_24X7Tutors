import { expect } from '@playwright/test';
import { env } from '../../config/env';
import type { BasePage } from '../pages/BasePage';
import { Given, Then } from '../fixtures/fixtures';

const CURRENT_PAGE = 'currentPage';

Given('I open the {string} page', async ({ pageNamed, scenario }, name: string) => {
  const target = pageNamed(name);
  await target.open();
  scenario.set(CURRENT_PAGE, target);
});

Given(
  'I open the {string} page as a first-time visitor',
  async ({ pageNamed, scenario }, name: string) => {
    // Pop-ups are left alone so the scenario can check them.
    const target = pageNamed(name);
    await target.open({ dismissOverlays: false });
    scenario.set(CURRENT_PAGE, target);
  },
);

Then('the page is served over HTTPS', async ({ page }) => {
  expect(new URL(page.url()).protocol).toBe('https:');
});

Then('the page title contains {string}', async ({ page }, text: string) => {
  await expect(page).toHaveTitle(new RegExp(escapeRegExp(text)));
});

Then('the page heading is {string}', async ({ scenario }, text: string) => {
  const current = scenario.get(CURRENT_PAGE) as BasePage;
  await expect(current.page.getByRole('heading', { level: 1 })).toHaveText(text);
});

Then('I am taken to {string}', async ({ page }, path: string) => {
  await expect(page).toHaveURL(new URL(path, env.baseUrl).toString());
});

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
