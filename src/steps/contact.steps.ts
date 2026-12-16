import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import type { Branch } from '../pages/ContactPage';
import { Then } from '../fixtures/fixtures';

Then(
  'the {string} branch section shows these links:',
  async ({ contactPage }, branch: Branch, table: DataTable) => {
    for (const [text, href] of table.raw()) {
      await expect(contactPage.branchLink(branch, text), `link "${text}"`).toHaveAttribute('href', href);
    }
  },
);

Then(
  'the {string} branch section is in view and mentions {string}',
  async ({ contactPage }, branch: Branch, place: string) => {
    const section = contactPage.branchSection(branch);
    await expect(section).toBeInViewport();
    await expect(section).toContainText(place);
  },
);
