import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class NavigationPage extends BasePage {
  readonly lienAccueil: Locator;
  readonly lienProduits: Locator;
  readonly lienPanier: Locator;
  readonly lienConnexion: Locator;
  readonly lienCasDeTest: Locator;
  readonly lienApi: Locator;
  readonly lienTutorielsVideo: Locator;
  readonly lienContact: Locator;
  readonly lienSiteWeb: Locator;
  private urlRetour = '';

  constructor(page: Page) {
    super(page);
    this.lienAccueil = page.locator('#header').getByRole('link', { name: /Home/ });
    this.lienProduits = page.getByRole('link', { name: /Products/ });
    this.lienPanier = page.getByRole('banner').getByRole('link', { name: /Cart/ });
    this.lienConnexion = page.getByRole('link', { name: /Signup \/ Login/ });
    this.lienCasDeTest = page.locator('#header').getByRole('link', { name: /Test Cases/ });
    this.lienApi = page.getByRole('link', { name: /API Testing/ });
    this.lienTutorielsVideo = page.getByRole('link', { name: /Video Tutorials/ });
    this.lienContact = page.getByRole('link', { name: /Contact us/i });
    this.lienSiteWeb = page.getByRole('link', { name: /Website for automation/i });
  }

  async ouvrir_l_accueil(): Promise<void> { await this.cliquer(this.lienAccueil); }
  async ouvrir_les_produits(): Promise<void> { await this.cliquer(this.lienProduits); }
  async ouvrir_le_panier(): Promise<void> { await this.cliquer(this.lienPanier); }
  async ouvrir_la_connexion(): Promise<void> { await this.cliquer(this.lienConnexion); }
  async ouvrir_les_cas_de_test(): Promise<void> { await this.cliquer(this.lienCasDeTest); }
  async ouvrir_l_api(): Promise<void> { await this.cliquer(this.lienApi); }
  async ouvrir_les_tutoriels_video(): Promise<void> { this.urlRetour = this.page.url(); await this.cliquer(this.lienTutorielsVideo); }
  async revenir_des_tutoriels_video(): Promise<void> { await this.page.goto(this.urlRetour); }
  async ouvrir_contact(): Promise<void> { await this.cliquer(this.lienContact); }
  async ouvrir_le_site_automatisation(): Promise<void> { await this.cliquer(this.lienSiteWeb); }
}
