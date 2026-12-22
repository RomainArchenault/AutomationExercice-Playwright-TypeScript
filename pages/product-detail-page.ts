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
    const categorie = page.getByText(/^Category:/);
    this.nomProduit = categorie.locator('xpath=preceding-sibling::h2');
    this.categorie = categorie;
    this.prix = page.getByText(/^Rs\./);
    this.disponibilite = page.getByText(/^Availability:/);
    this.condition = page.getByText(/^Condition:/);
    this.marque = page.getByText(/^Brand:/);
  }
}
