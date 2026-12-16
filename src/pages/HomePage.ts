import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly path = '/';

  readonly hero: Locator;
  readonly heroHeading: Locator;
  readonly enrolNowLink: Locator;
  readonly enquireNowLink: Locator;
  readonly nextSlideButton: Locator;
  readonly pauseSlidesButton: Locator;
  readonly playSlidesButton: Locator;

  constructor(page: Page) {
    super(page);
    this.hero = page.locator('#hero');
    this.heroHeading = this.hero.getByRole('heading', { level: 1 });
    this.enrolNowLink = this.hero.getByRole('link', { name: 'Enrol Now' });
    this.enquireNowLink = this.hero.getByRole('link', { name: 'Enquire Now' });
    this.nextSlideButton = this.hero.getByRole('button', { name: 'Next slide' });
    this.pauseSlidesButton = this.hero.getByRole('button', { name: 'Pause slide rotation' });
    this.playSlidesButton = this.hero.getByRole('button', { name: 'Play slide rotation' });
  }

  sectionHeading(name: string): Locator {
    // Section headings start with an icon, which adds a character before the text,
    // so match headings that end with the name rather than an exact match.
    return this.page.getByRole('heading', { level: 2, name: new RegExp(`${escapeRegExp(name)}$`) });
  }
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
