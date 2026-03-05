import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.hepsiburada.com');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchProduct(product: string) {
    const encoded = encodeURIComponent(product);
    await this.page.goto(`https://www.hepsiburada.com/ara?q=${encoded}`);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickInitialComponent() {
    await this.page.locator('.initialComponent-hk7c_9tvgJ8ELzRuGJwC').click();
  }
}