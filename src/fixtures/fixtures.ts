import { createBdd, test as base } from 'playwright-bdd';
import { env } from '../../config/env';
import type { BasePage } from '../pages/BasePage';
import { ContactPage } from '../pages/ContactPage';
import { CoursesPage } from '../pages/CoursesPage';
import { FaqPage } from '../pages/FaqPage';
import { HomePage } from '../pages/HomePage';

/** Analytics and tracking hosts blocked during tests (see BLOCK_ANALYTICS). */
const trackingHosts = /google-analytics\.com|googletagmanager\.com|doubleclick\.net|facebook\.net|clarity\.ms|hotjar\.com/;

type Pages = {
  homePage: HomePage;
  faqPage: FaqPage;
  elevenPlusCoursesPage: CoursesPage;
  gcseCoursesPage: CoursesPage;
  contactPage: ContactPage;
};

type Fixtures = Pages & {
  /** Finds a page object by the name used in feature files, for example "FAQ". */
  pageNamed: (name: string) => BasePage;
  /** Values shared between the steps of one scenario, like Reqnroll's ScenarioContext. */
  scenario: Map<string, unknown>;
};

/**
 * Fixtures are Playwright's dependency injection: a step asks for `faqPage` and
 * gets a new FaqPage for its own browser tab. Each scenario gets fresh objects,
 * so nothing is shared between scenarios running in parallel.
 */
export const test = base.extend<Fixtures>({
  page: async ({ page }, use) => {
    if (env.blockAnalytics) {
      await page.route(trackingHosts, (route) => route.abort());
    }
    await use(page);
  },

  homePage: async ({ page }, use) => use(new HomePage(page)),
  faqPage: async ({ page }, use) => use(new FaqPage(page)),
  elevenPlusCoursesPage: async ({ page }, use) => use(new CoursesPage(page, '/courses')),
  gcseCoursesPage: async ({ page }, use) => use(new CoursesPage(page, '/gcse-courses')),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),

  pageNamed: async ({ homePage, faqPage, elevenPlusCoursesPage, gcseCoursesPage, contactPage }, use) => {
    const pages: Record<string, BasePage> = {
      home: homePage,
      faq: faqPage,
      '11+ courses': elevenPlusCoursesPage,
      'gcse courses': gcseCoursesPage,
      'contact us': contactPage,
    };
    await use((name: string) => {
      const found = pages[name.toLowerCase()];
      if (!found) {
        throw new Error(`No page object named "${name}". Known pages: ${Object.keys(pages).join(', ')}.`);
      }
      return found;
    });
  },

  scenario: async ({}, use) => use(new Map()),
});

export const { Given, When, Then, Before } = createBdd(test);
