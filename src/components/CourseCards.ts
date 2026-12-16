import type { Locator, Page } from '@playwright/test';

/** The grid of course cards on the 11+ and GCSE course pages. */
export class CourseCards {
  readonly cards: Locator;
  readonly titles: Locator;

  constructor(private readonly page: Page) {
    this.cards = page.locator('.course-card');
    this.titles = this.cards.locator('.course-title');
  }

  card(title: string): Locator {
    // A `has` locator is searched inside each card, so it starts from the page, not from this.cards.
    return this.cards.filter({
      has: this.page.locator('.course-title').getByText(title, { exact: true }),
    });
  }

  viewDetailsLink(title: string): Locator {
    return this.card(title).getByRole('link', { name: 'View Details' });
  }

  async openDetails(title: string): Promise<void> {
    await this.viewDetailsLink(title).click();
  }
}
