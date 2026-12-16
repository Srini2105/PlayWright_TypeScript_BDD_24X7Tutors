import { expect } from '@playwright/test';
import { Then, When } from '../fixtures/fixtures';

Then(
  'the cookie banner is shown with {string} and {string} buttons',
  async ({ homePage }, first: string, second: string) => {
    const banner = homePage.cookieBanner;
    await expect(banner.root).toBeVisible();
    await expect(banner.heading).toBeVisible();
    await expect(banner.root.getByRole('button', { name: first })).toBeVisible();
    await expect(banner.root.getByRole('button', { name: second })).toBeVisible();
  },
);

Then('the cookie banner links to {string}', async ({ homePage }, path: string) => {
  await expect(homePage.cookieBanner.policyLink).toHaveAttribute('href', path);
});

When('I choose {string} on the cookie banner', async ({ homePage }, button: string) => {
  await homePage.cookieBanner.root.getByRole('button', { name: button }).click();
});

Then('the cookie banner is closed', async ({ homePage }) => {
  await expect(homePage.cookieBanner.root).toBeHidden();
});
