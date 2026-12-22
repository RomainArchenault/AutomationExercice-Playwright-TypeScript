import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly titreTousLesProduits: Locator;

  constructor(page: Page) {
    super(page);
    this.titreTousLesProduits = page.getByRole('heading', { name: 'All Products', exact: true });
  }

  lien_voir_produit(nomProduit: string): Locator {
    const texteNomProduit = this.page.getByText(nomProduit, { exact: true });
    const ficheProduit = texteNomProduit.locator(
      'xpath=ancestor::div[.//a[contains(@href, "/product_details/")]][1]',
    );
    return ficheProduit.getByRole('link', { name: /View Product/ });
  }

  async verifier_liste_visible(nomProduit: string): Promise<void> {
    await this.lien_voir_produit(nomProduit).waitFor({ state: 'visible' });
  }

  async voir_produit(nomProduit: string): Promise<void> {
    await this.cliquer(this.lien_voir_produit(nomProduit));
  }
}
