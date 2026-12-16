import type { Locator } from '@playwright/test';

/** A row of buttons where one is selected at a time, such as the FAQ categories. */
export class FilterButtons {
  readonly buttons: Locator;
  readonly selected: Locator;

  constructor(root: Locator, activeClass = 'active') {
    this.buttons = root.getByRole('button');
    this.selected = root.locator(`button.${activeClass}`);
  }

  button(name: string): Locator {
    return this.buttons.filter({ hasText: name }).first();
  }

  async select(name: string): Promise<void> {
    await this.button(name).click();
  }

  async names(): Promise<string[]> {
    return (await this.buttons.allInnerTexts()).map((text) => text.trim());
  }
}
