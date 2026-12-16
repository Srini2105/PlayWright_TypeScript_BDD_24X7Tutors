import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type Branch = 'Manchester' | 'Leeds' | 'Birmingham';

export class ContactPage extends BasePage {
  readonly path = '/contact-us';

  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: 'Contact Us' });
  }

  /** Each branch has its own section, which the top-bar links jump to (#manchester and so on). */
  branchSection(branch: Branch): Locator {
    return this.page.locator(`#${branch.toLowerCase()}`);
  }

  /** A phone or email link inside one branch's section (the header and footer repeat some numbers). */
  branchLink(branch: Branch, text: string): Locator {
    return this.branchSection(branch).getByRole('link', { name: text, exact: true });
  }
}
