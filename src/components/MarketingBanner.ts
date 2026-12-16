import type { Locator, Page } from '@playwright/test';

/** The promotional banner that slides up from the bottom of the page ("Early bird offer"). */
export class MarketingBanner {
  readonly root: Locator;
  /** The banner while it is open, not while it is playing its closing animation. */
  readonly openRoot: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.root = page.locator('.marketing-bottom-banner');
    this.openRoot = page.locator('.marketing-bottom-banner:not(.is-closing)');
    // The close button is an icon with no accessible name, so a class selector is the only option.
    this.closeButton = this.root.locator('.marketing-bottom-banner__close');
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
