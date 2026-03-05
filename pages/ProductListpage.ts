import { Page, expect } from '@playwright/test';

export class ProductListPage {
  selectFirstProduct() {
    throw new Error('Method not implemented.');
  }
  constructor(private page: Page) {}

  async verifyPageLoaded() {
    await expect(this.page).toHaveURL(/ara\?q=/, { timeout: 15000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async applyFilters() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(6000);

    // Cinsiyet: Erkek
    const cinsiyetSection = this.page.locator('label').filter({ hasText: 'Cinsiyet' })
      .locator('[data-test-id="collapse-icon"]');
    if (await cinsiyetSection.isVisible({ timeout: 3000 })) {
      await cinsiyetSection.click();
      await this.page.waitForTimeout(500);
    }
    await this.page.locator('label').filter({ hasText: /^Erkek$/ }).click();
    await this.page.waitForTimeout(1000);

   

    

    }

    }
