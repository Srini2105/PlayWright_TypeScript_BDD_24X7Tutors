import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import { Then, When } from '../fixtures/fixtures';

Then('the FAQ categories are:', async ({ faqPage }, table: DataTable) => {
  await expect(faqPage.categories.buttons).toHaveText(table.raw().flat());
});

Then('{string} is the selected category', async ({ faqPage }, name: string) => {
  await expect(faqPage.categories.selected).toHaveText(name);
});

When('I search the FAQs for {string}', async ({ faqPage }, text: string) => {
  await faqPage.search(text);
});

When('I choose the {string} category', async ({ faqPage }, name: string) => {
  await faqPage.categories.select(name);
});

Then('only these questions are shown:', async ({ faqPage }, table: DataTable) => {
  await expect(faqPage.questions.titles()).toHaveText(table.raw().flat());
});

Then('no questions are shown', async ({ faqPage }) => {
  await expect(faqPage.questions.items).toHaveCount(0);
});

Then('I see the message {string}', async ({ page }, message: string) => {
  await expect(page.getByText(message, { exact: true })).toBeVisible();
});

Then('every question shown is in the {string} category', async ({ faqPage }, category: string) => {
  const badges = faqPage.questions.badges();
  // Wait for the filter to apply: the list is shorter than the full list and not empty.
  await expect(badges.first()).toHaveText(category);
  await expect(badges.filter({ hasNotText: category })).toHaveCount(0);
});

When('I open the question {string}', async ({ faqPage }, question: string) => {
  await faqPage.questions.expand(question);
});

Then('the answer to {string} is hidden', async ({ faqPage }, question: string) => {
  await expect(faqPage.questions.answer(question)).toBeHidden();
});

Then(
  'the answer to {string} contains {string}',
  async ({ faqPage }, question: string, text: string) => {
    const answer = faqPage.questions.answer(question);
    await expect(answer).toBeVisible();
    await expect(answer).toContainText(text);
  },
);
