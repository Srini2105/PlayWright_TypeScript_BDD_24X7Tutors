import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import type { CoursesPage } from '../pages/CoursesPage';
import { Then, When } from '../fixtures/fixtures';

/** The course page opened by "I open the ... page" earlier in the scenario. */
function coursesOnCurrentPage(scenario: Map<string, unknown>) {
  return (scenario.get('currentPage') as CoursesPage).courses;
}

Then('these courses are listed:', async ({ scenario }, table: DataTable) => {
  const courses = coursesOnCurrentPage(scenario);
  for (const title of table.raw().flat()) {
    await expect(courses.card(title), `course "${title}"`).toBeVisible();
  }
});

Then('every course has a {string} link', async ({ scenario }, linkText: string) => {
  const courses = coursesOnCurrentPage(scenario);
  await expect(courses.cards.first()).toBeVisible();
  const count = await courses.cards.count();
  await expect(courses.cards.getByRole('link', { name: linkText })).toHaveCount(count);
});

When('I open the details for the {string} course', async ({ scenario }, title: string) => {
  await coursesOnCurrentPage(scenario).openDetails(title);
});
