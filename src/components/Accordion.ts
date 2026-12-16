import type { Locator } from '@playwright/test';

/**
 * A list of expandable question-and-answer items, such as the FAQ list.
 * Each item has a heading (the question), a badge (its category) and a hidden answer.
 */
export class Accordion {
  readonly items: Locator;

  constructor(
    root: Locator,
    private readonly selectors = {
      item: '.faq-item',
      header: '.faq-question',
      title: 'h4',
      badge: '.category-badge',
      body: '.faq-answer',
    },
  ) {
    this.items = root.locator(this.selectors.item);
  }

  item(title: string): Locator {
    return this.items.filter({
      has: this.items.page().getByRole('heading', { name: title, exact: true }),
    });
  }

  titles(): Locator {
    return this.items.locator(this.selectors.title);
  }

  badges(): Locator {
    return this.items.locator(this.selectors.badge);
  }

  answer(title: string): Locator {
    return this.item(title).locator(this.selectors.body);
  }

  async expand(title: string): Promise<void> {
    await this.item(title).locator(this.selectors.header).click();
  }
}
