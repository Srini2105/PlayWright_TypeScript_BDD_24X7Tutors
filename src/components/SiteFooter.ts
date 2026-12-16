import type { Locator, Page } from '@playwright/test';

/** The footer shown on every page: quick links, legal links and contact details. */
export class SiteFooter {
  readonly root: Locator;

  constructor(page: Page) {
    this.root = page.locator('footer');
  }

  link(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true });
  }
}
