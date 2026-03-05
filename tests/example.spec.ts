import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { ProductListPage } from '../pages/productlistpage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { BasketPage } from '../pages/BasketPage';

test('Adidas ayakkabı filtrele ve sepete ekle', async ({ page }) => {
  const homePage = new HomePage(page);
  const productListPage = new ProductListPage(page);
  const productDetailPage = new ProductDetailPage(page);
  const basketPage = new BasketPage(page);


  
  // 1-2: Ana sayfa aç ve arama yap
  await homePage.goto();
  await homePage.searchProduct('adidas ayakkabi');

  // 3: Ürün listeleme sayfası doğrula
  await productListPage.verifyPageLoaded();

  // 4-5: Filtreleri uygula
  await productListPage.applyFilters();

  // 6-7: Filtrelerin uygulandığını doğrula
  await productListPage.verifyFiltersApplied();

  // 8: İlk ürünü seç
  await productListPage.selectFirstProduct();

  // 9-10: Sepete ekle (login olmadan)
  await productDetailPage.addToCartWithoutLogin();

  // 11: Sepet doğrula
  await basketPage.verifyCartContents();
});