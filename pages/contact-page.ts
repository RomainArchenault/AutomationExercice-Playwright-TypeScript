import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  readonly titreGetInTouch: Locator;
  readonly champNom: Locator;
  readonly champEmail: Locator;
  readonly champSujet: Locator;
  readonly champMessage: Locator;
  readonly champFichier: Locator;
  readonly boutonSoumettre: Locator;
  readonly messageSucces: Locator;

  constructor(page: Page) {
    super(page);
    this.titreGetInTouch = page.getByRole('heading', { name: /GET IN TOUCH/i });
    this.champNom = page.getByPlaceholder('Name', { exact: true });
    this.champEmail = page.getByPlaceholder('Email', { exact: true });
    this.champSujet = page.getByPlaceholder('Subject', { exact: true });
    this.champMessage = page.getByPlaceholder('Your Message Here', { exact: true });
    this.champFichier = page.locator('input[type="file"]');
    this.boutonSoumettre = page.getByRole('button', { name: /Submit/i });
    this.messageSucces = page.locator('#contact-page .alert-success');
  }

  async remplir_formulaire(nom: string, email: string, sujet: string, message: string): Promise<void> {
    await this.saisir(this.champNom, nom);
    await this.saisir(this.champEmail, email);
    await this.saisir(this.champSujet, sujet);
    await this.saisir(this.champMessage, message);
  }

  async uploader_fichier(chemin: string): Promise<void> {
    await this.champFichier.setInputFiles(chemin);
  }

  async soumettre(): Promise<void> {
    // Au submit, le site affiche un confirm() natif « Press OK to proceed! ».
    // Sans listener, Playwright le refuse automatiquement et le message de
    // succès ne s'affiche pas. On l'accepte avant de cliquer (c'est le « OK »).
    const formulaireValide = await this.champEmail.evaluate((email: HTMLInputElement) =>
      email.form?.checkValidity() ?? true,
    );
    if (!formulaireValide) {
      await this.cliquer(this.boutonSoumettre);
      return;
    }

    let confirmation: Promise<void> | undefined;
    this.page.once('dialog', (dialog) => {
      confirmation = dialog.accept();
    });
    await this.cliquer(this.boutonSoumettre);
    await confirmation;
  }

  async soumettre_en_refusant_dialogue(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.dismiss());
    await this.cliquer(this.boutonSoumettre);
  }

  async renseigner_le_nom(nom: string): Promise<void> {
    await this.saisir(this.champNom, nom);
  }

  async renseigner_l_email(email: string): Promise<void> {
    await this.saisir(this.champEmail, email);
  }

  async renseigner_le_sujet(sujet: string): Promise<void> {
    await this.saisir(this.champSujet, sujet);
  }

  async renseigner_le_message(message: string): Promise<void> {
    await this.saisir(this.champMessage, message);
  }
}
