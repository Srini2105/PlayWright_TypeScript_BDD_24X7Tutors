import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import { Then, When } from '../fixtures/fixtures';

Then('the main menu contains:', async ({ homePage }, table: DataTable) => {
  const expected = table.raw().flat();
  await expect(homePage.header.topLevelMenuItems).toHaveCount(expected.length);
  expect(await homePage.header.topLevelMenuNames()).toEqual(expected);
});

When('I open the {string} menu', async ({ homePage }, menu: string) => {
  await homePage.header.openMenu(menu);
});

When('I choose {string} from the menu', async ({ homePage }, link: string) => {
  await homePage.header.menuLink(link).click();
});

When('I click the {string} link in the header', async ({ homePage }, name: string) => {
  await homePage.header.topBarLink(name).click();
});

Then(
  'the footer link {string} points to {string}',
  async ({ homePage }, name: string, path: string) => {
    await expect(homePage.footer.link(name)).toHaveAttribute('href', path);
  },
);
