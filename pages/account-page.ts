import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  readonly lienContinuer: Locator;
  readonly lienSupprimerCompte: Locator;
  readonly lienDeconnexion: Locator;
  readonly messageCompteSupprime: Locator;

  constructor(page: Page) {
    super(page);
    this.lienContinuer = page.getByRole('link', { name: 'Continue' });
    this.lienSupprimerCompte = page.getByRole('link', { name: /Delete Account/ });
    this.lienDeconnexion = page.getByRole('link', { name: /Logout/ });
    this.messageCompteSupprime = page.getByText('Account Deleted!');
  }

  async continuer(): Promise<void> {
    await this.cliquer(this.lienContinuer);
  }

  async supprimer_le_compte(): Promise<void> {
    await this.cliquer(this.lienSupprimerCompte);
  }

  async se_deconnecter(): Promise<void> {
    await this.cliquer(this.lienDeconnexion);
  }

  message_identifie_en_tant_que(identifier: string): Locator {
    return this.page.getByText(`Logged in as ${identifier}`);
  }
}
