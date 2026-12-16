import type { Page } from '@playwright/test';
import { CookieBanner } from './CookieBanner';
import { MarketingBanner } from './MarketingBanner';

/**
 * Pop-ups that can appear at any time and cover the page.
 *
 * Instead of fixed waits, this registers Playwright locator handlers: whenever a
 * pop-up is visible before an action or assertion, Playwright closes it first and
 * then carries on. Scenarios that test the pop-ups themselves don't call this.
 */
export class Overlays {
  private registered = false;

  constructor(private readonly page: Page) {}

  async autoDismiss(): Promise<void> {
    if (this.registered) return;
    this.registered = true;

    const cookieBanner = new CookieBanner(this.page);
    const marketingBanner = new MarketingBanner(this.page);

    await this.page.addLocatorHandler(cookieBanner.root, () => cookieBanner.dismiss());
    // The banner plays a closing animation, so don't wait for it to be fully hidden:
    // ignore a banner that is already closing, and carry on straight after clicking close.
    await this.page.addLocatorHandler(
      marketingBanner.openRoot,
      () => marketingBanner.close(),
      { noWaitAfter: true },
    );
  }
}
