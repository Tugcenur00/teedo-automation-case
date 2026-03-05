import { Page, expect } from '@playwright/test';

export class ProductDetailPage {
  constructor(private page: Page) {}

  async addToCartWithoutLogin() {
    
    await this.page.getByRole('button', { name: /Sepete Ekle/i }).click();
    // Login olmadan devam et
    const continueWithoutLogin = this.page.getByRole('button', { name: /Üye olmadan devam et|Giriş yapmadan devam/i });
    if (await continueWithoutLogin.isVisible()) {
      await continueWithoutLogin.click();
    }
  }
}