import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  readonly nomProduit: Locator;
  readonly categorie: Locator;
  readonly prix: Locator;
  readonly disponibilite: Locator;
  readonly condition: Locator;
  readonly marque: Locator;

  constructor(page: Page) {
    super(page);
    const info = page.locator('.product-information');
    this.nomProduit = info.locator('h2').first();
    this.categorie = info.locator('p').filter({ hasText: 'Category:' }).first();
    this.prix = info.locator('span span').first();
    this.disponibilite = info.locator('p').filter({ hasText: 'Availability:' }).first();
    this.condition = info.locator('p').filter({ hasText: 'Condition:' }).first();
    this.marque = info.locator('p').filter({ hasText: 'Brand:' }).first();
  }
}
