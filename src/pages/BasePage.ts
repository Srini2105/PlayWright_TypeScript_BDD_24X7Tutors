import type { Page, Response } from '@playwright/test';
import { CookieBanner } from '../components/CookieBanner';
import { MarketingBanner } from '../components/MarketingBanner';
import { Overlays } from '../components/Overlays';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export type OpenOptions = {
  /** Close the cookie and marketing pop-ups automatically. Default: true. */
  dismissOverlays?: boolean;
};

/**
 * Shared parts of every page. Page objects get their components as properties
 * (composition), so tests call `faqPage.header.openMenu(...)` rather than
 * a long list of pass-through methods on the base class.
 */
export abstract class BasePage {
  /** Path relative to the base URL, for example '/faq'. */
  abstract readonly path: string;

  readonly header: SiteHeader;
  readonly footer: SiteFooter;
  readonly cookieBanner: CookieBanner;
  readonly marketingBanner: MarketingBanner;
  private readonly overlays: Overlays;

  constructor(readonly page: Page) {
    this.header = new SiteHeader(page);
    this.footer = new SiteFooter(page);
    this.cookieBanner = new CookieBanner(page);
    this.marketingBanner = new MarketingBanner(page);
    this.overlays = new Overlays(page);
  }

  async open({ dismissOverlays = true }: OpenOptions = {}): Promise<Response | null> {
    if (dismissOverlays) {
      await this.overlays.autoDismiss();
    }
    return this.page.goto(this.path);
  }

  /** Turns on automatic pop-up closing for a page that was reached by clicking. */
  async dismissOverlays(): Promise<void> {
    await this.overlays.autoDismiss();
  }
}
