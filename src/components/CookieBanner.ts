import type { Locator, Page } from '@playwright/test';

/** The "We use cookies" consent dialog shown to first-time visitors. */
export class CookieBanner {
  readonly root: Locator;
  readonly heading: Locator;
  readonly acceptButton: Locator;
  readonly laterButton: Locator;
  readonly policyLink: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('dialog', { name: 'Cookie consent' });
    this.heading = this.root.getByRole('heading', { name: 'We use cookies' });
    this.acceptButton = this.root.getByRole('button', { name: 'Accept' });
    this.laterButton = this.root.getByRole('button', { name: 'Later' });
    this.policyLink = this.root.getByRole('link', { name: 'View Cookie Policy' });
  }

  /** Chooses "Later", the option that doesn't accept non-essential cookies. */
  async dismiss(): Promise<void> {
    await this.laterButton.click();
  }
}
