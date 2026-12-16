import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import { Then, When } from '../fixtures/fixtures';

const SLIDE_BEFORE = 'heroHeadingBefore';

Then(
  'the hero banner shows the {string} and {string} links',
  async ({ homePage }, enrolText: string, enquireText: string) => {
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.enrolNowLink).toHaveText(enrolText);
    await expect(homePage.enquireNowLink).toHaveText(enquireText);
  },
);

Then('I can see these sections:', async ({ homePage }, table: DataTable) => {
  for (const name of table.raw().flat()) {
    await expect(homePage.sectionHeading(name), `section "${name}"`).toBeVisible();
  }
});

When('I pause the hero carousel', async ({ homePage, scenario }) => {
  await homePage.pauseSlidesButton.click();
  await expect(homePage.playSlidesButton).toBeVisible();
  scenario.set(SLIDE_BEFORE, await homePage.heroHeading.innerText());
});

When('I move the hero carousel to the next slide', async ({ homePage }) => {
  await homePage.nextSlideButton.click();
});

Then('the hero carousel shows a different slide', async ({ homePage, scenario }) => {
  await expect(homePage.heroHeading).not.toHaveText(scenario.get(SLIDE_BEFORE) as string);
});

Then('the hero carousel can be played again', async ({ homePage }) => {
  await homePage.playSlidesButton.click();
  await expect(homePage.pauseSlidesButton).toBeVisible();
});
