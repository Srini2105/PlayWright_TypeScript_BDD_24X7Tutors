import type { Locator, Page } from '@playwright/test';
import { Accordion } from '../components/Accordion';
import { FilterButtons } from '../components/FilterButtons';
import { BasePage } from './BasePage';

export class FaqPage extends BasePage {
  readonly path = '/faq';

  readonly heading: Locator;
  readonly searchBox: Locator;
  readonly noResultsMessage: Locator;
  readonly categories: FilterButtons;
  readonly questions: Accordion;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: 'Frequently Asked Questions' });
    this.searchBox = page.getByPlaceholder('Search for questions...');
    this.noResultsMessage = page.getByText('No results found');
    this.categories = new FilterButtons(page.locator('.category-list'));
    this.questions = new Accordion(page.locator('body'));
  }

  async search(text: string): Promise<void> {
    await this.searchBox.fill(text);
  }
}
