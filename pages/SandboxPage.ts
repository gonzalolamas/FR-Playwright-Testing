import { Page, Locator } from '@playwright/test';

export class SandboxPage {

  pastaCheckbox: Locator;

  constructor(private page: Page) {
    this.pastaCheckbox = page.getByLabel('Pasta 🍝');
  }

  async checkPasta() {
    await this.pastaCheckbox.check();
  }

}