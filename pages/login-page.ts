import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly titreConnexion: Locator;
  readonly formulaireConnexion: Locator;
  readonly champEmailConnexion: Locator;
  readonly champMotDePasseConnexion: Locator;
  readonly boutonConnexion: Locator;
  readonly messageErreur: Locator;

  constructor(page: Page) {
    super(page);
    this.titreConnexion = page.getByRole('heading', { name: 'Login to your account', exact: true });
    this.formulaireConnexion = page.locator('form').filter({
      has: page.getByRole('button', { name: 'Login', exact: true }),
    });
    this.champEmailConnexion = this.formulaireConnexion.getByPlaceholder('Email Address');
    this.champMotDePasseConnexion = this.formulaireConnexion.getByPlaceholder('Password');
    this.boutonConnexion = this.formulaireConnexion.getByRole('button', { name: 'Login', exact: true });
    this.messageErreur = page.getByText('Your email or password is incorrect!');
  }

  async saisir_identifiants(email: string, password: string): Promise<void> {
    await this.saisir(this.champEmailConnexion, email);
    await this.saisir(this.champMotDePasseConnexion, password);
  }

  async soumettre_connexion(): Promise<void> {
    await this.cliquer(this.boutonConnexion);
  }
}
