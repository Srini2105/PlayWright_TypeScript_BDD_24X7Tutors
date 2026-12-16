import type { Locator, Page } from '@playwright/test';

/** The header shown on every page: top bar, logo, main menu and Parent login link. */
export class SiteHeader {
  readonly root: Locator;
  readonly logoLink: Locator;
  readonly mainMenu: Locator;
  readonly topLevelMenuItems: Locator;
  readonly parentLoginLink: Locator;

  constructor(private readonly page: Page) {
    this.root = page.getByRole('banner');
    this.logoLink = this.root.getByRole('link', { name: 'Tutors24x7 home' });
    this.mainMenu = page.locator('#navmenu');
    this.topLevelMenuItems = this.mainMenu.locator(':scope > ul > li > a');
    this.parentLoginLink = this.root.getByRole('link', { name: 'Parent login' });
  }

  /** A link in the top bar, for example a branch name such as "Leeds". */
  topBarLink(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true });
  }

  /** A top-level menu entry such as "Courses" or "Contact Us". */
  menuItem(name: string): Locator {
    // Match the whole first word(s) of the entry, so "Courses" doesn't match "11+ Courses".
    return this.topLevelMenuItems
      .filter({ hasText: new RegExp(`^\\s*${escapeRegExp(name)}(?=\\s|$)`) })
      .first();
  }

  /** Opens a drop-down menu. The site opens them on hover. */
  async openMenu(name: string): Promise<void> {
    await this.menuItem(name).hover();
  }

  /** A link inside the main menu, including links in drop-down menus. */
  menuLink(name: string): Locator {
    return this.mainMenu.getByRole('link', { name, exact: true }).first();
  }

  /** Text of each top-level menu entry, without decorations such as the "*" on Offers. */
  async topLevelMenuNames(): Promise<string[]> {
    const texts = await this.topLevelMenuItems.allInnerTexts();
    return texts.map((text) => text.split('\n')[0].trim());
  }
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
