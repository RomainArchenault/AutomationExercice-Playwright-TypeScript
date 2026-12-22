import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly titreTousLesProduits: Locator;
  readonly listeProduits: Locator;

  constructor(page: Page) {
    super(page);
    this.titreTousLesProduits = page.getByRole('heading', { name: 'All Products', exact: true });
    this.listeProduits = page.locator('.features_items .product-image-wrapper');
  }

  premier_produit(): Locator {
    return this.listeProduits.first();
  }

  async verifier_liste_visible(): Promise<void> {
    await this.premier_produit().waitFor({ state: 'visible' });
  }

  lien_voir_produit(produit: Locator): Locator {
    return produit.getByRole('link', { name: /View Product/ });
  }

  async voir_premier_produit(): Promise<void> {
    const premier = this.premier_produit();
    await this.cliquer(this.lien_voir_produit(premier));
  }
}
