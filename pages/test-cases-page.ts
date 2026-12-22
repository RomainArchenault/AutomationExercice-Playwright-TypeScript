import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TestCasesPage extends BasePage {
  readonly titreTestCases: Locator;

  constructor(page: Page) {
    super(page);
    this.titreTestCases = page.getByRole('heading', { name: 'Test Cases', exact: true });
  }

  /**
   * Lien d'un cas de test par son numéro (ex: 1 pour "Test Case 1: Register User").
   */
  lien_cas_de_test(numero: number): Locator {
    return this.page.getByRole('link', { name: new RegExp(`Test Case ${numero}:`) });
  }

  /**
   * Détail (contenu déployé) d'un cas de test.
   * L'ID #collapse{N} est utilisé car c'est le seul moyen stable de référencer
   * le panneau déployé sans dépendre de classes CSS ou de positions.
   */
  detail_cas_de_test(numero: number): Locator {
    return this.page.locator(`#collapse${numero}`);
  }

  async ouvrir_cas_de_test(numero: number): Promise<void> {
    await this.cliquer(this.lien_cas_de_test(numero));
  }
}
