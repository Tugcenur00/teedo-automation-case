import { Page, expect } from '@playwright/test';

export class BasketPage {
  constructor(private page: Page) {}

  async verifyCartContents() {
    await expect(this.page.getByText('Sepetim (1 ürün)')).toBeVisible();
    await expect(this.page.getByText('Kargo Bedava')).toBeVisible();
  }

  async verifyProductInfo(productName: string) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }
}