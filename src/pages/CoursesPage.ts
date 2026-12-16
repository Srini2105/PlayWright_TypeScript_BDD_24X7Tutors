import type { Locator, Page } from '@playwright/test';
import { CourseCards } from '../components/CourseCards';
import { BasePage } from './BasePage';

/** A course list page. The 11+ and GCSE lists share a layout, so one class covers both. */
export class CoursesPage extends BasePage {
  readonly heading: Locator;
  readonly courses: CourseCards;

  constructor(
    page: Page,
    readonly path: string,
  ) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.courses = new CourseCards(page);
  }
}
