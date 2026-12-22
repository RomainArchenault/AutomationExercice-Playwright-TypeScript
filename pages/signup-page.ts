import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { AccountData } from '../data/db_accounts';

export type ChampObligatoire = {
  locator: Locator;
  valeur: string;
  type?: 'texte' | 'email' | 'pays';
};

export class SignupPage extends BasePage {
  readonly titreInscription: Locator;
  readonly champNomInscription: Locator;
  readonly champEmailInscription: Locator;
  readonly boutonInscription: Locator;
  readonly champMotDePasse: Locator;
  readonly listeJour: Locator;
  readonly listeMois: Locator;
  readonly listeAnnee: Locator;
  readonly caseNewsletter: Locator;
  readonly caseOffres: Locator;
  readonly champPrenom: Locator;
  readonly champNom: Locator;
  readonly champSociete: Locator;
  readonly champAdresse: Locator;
  readonly champAdresse2: Locator;
  readonly listePays: Locator;
  readonly champEtat: Locator;
  readonly champVille: Locator;
  readonly champCodePostal: Locator;
  readonly champTelephone: Locator;
  readonly boutonCreerCompte: Locator;
  readonly titreCompteCree: Locator;
  readonly messageErreurEmailExistante: Locator;

  constructor(page: Page) {
    super(page);
    this.titreInscription = page.getByRole('heading', { name: 'New User Signup!' });
    this.champNomInscription = page.getByRole('textbox', { name: 'Name' });
    this.champEmailInscription = page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address');
    this.boutonInscription = page.getByRole('button', { name: 'Signup' });
    this.champMotDePasse = page.getByRole('textbox', { name: 'Password *' });
    this.listeJour = page.locator('#days');
    this.listeMois = page.locator('#months');
    this.listeAnnee = page.locator('#years');
    this.caseNewsletter = page.getByRole('checkbox', { name: 'Sign up for our newsletter!' });
    this.caseOffres = page.getByRole('checkbox', { name: 'Receive special offers from' });
    this.champPrenom = page.getByRole('textbox', { name: 'First name *' });
    this.champNom = page.getByRole('textbox', { name: 'Last name *' });
    this.champSociete = page.getByRole('textbox', { name: 'Company', exact: true });
    this.champAdresse = page.getByRole('textbox', { name: 'Address * (Street address, P.' });
    this.champAdresse2 = page.getByRole('textbox', { name: 'Address 2' });
    this.listePays = page.getByLabel('Country *');
    this.champEtat = page.getByRole('textbox', { name: 'State *' });
    this.champVille = page.getByRole('textbox', { name: 'City * Zipcode *' });
    this.champCodePostal = page.locator('#zipcode');
    this.champTelephone = page.getByRole('textbox', { name: 'Mobile Number *' });
    this.boutonCreerCompte = page.getByRole('button', { name: 'Create Account' });
    this.titreCompteCree = page.getByText('Account Created!');
    this.messageErreurEmailExistante = page.getByText('Email Address already exist!');
  }

  radio_titre(title: string): Locator {
    return this.page.getByRole('radio', { name: title, exact: true });
  }

  async saisir_inscription(name: string, email: string): Promise<void> {
    await this.saisir(this.champNomInscription, name);
    await this.saisir(this.champEmailInscription, email);
  }

  async soumettre_inscription(): Promise<void> {
    await this.cliquer(this.boutonInscription);
  }

  async renseigner_compte(data: AccountData, requiredOnly = false): Promise<void> {
    await this.saisir(this.champMotDePasse, data.password);
    if (!requiredOnly) {
      await this.selectionner(this.radio_titre(data.title));
      await this.choisir(this.listeJour, data.birth_date);
      await this.choisir(this.listeMois, data.birth_month);
      await this.choisir(this.listeAnnee, data.birth_year);
      await this.cocher(this.caseNewsletter, true);
      await this.cocher(this.caseOffres, true);
    }
  }

  async renseigner_adresse(data: AccountData, requiredOnly = false): Promise<void> {
    await this.saisir(this.champPrenom, data.firstname);
    await this.saisir(this.champNom, data.lastname);
    if (!requiredOnly) await this.saisir(this.champSociete, data.company);
    await this.saisir(this.champAdresse, data.address1);
    if (!requiredOnly) await this.saisir(this.champAdresse2, data.address2);
    await this.choisir(this.listePays, data.country);
    await this.saisir(this.champEtat, data.state);
    await this.saisir(this.champVille, data.city);
    await this.saisir(this.champCodePostal, data.zipcode);
    await this.saisir(this.champTelephone, data.mobile_number);
  }

  async creer_le_compte(): Promise<void> {
    await this.cliquer(this.boutonCreerCompte);
  }

  async vider_mot_de_passe(): Promise<void> {
    await this.saisir(this.champMotDePasse, '');
  }

  async restaurer_mot_de_passe(password: string): Promise<void> {
    await this.saisir(this.champMotDePasse, password);
  }

  champs_obligatoires(data: AccountData): ChampObligatoire[] {
    return [
      { locator: this.page.locator('#name'), valeur: data.name },
      { locator: this.page.locator('#email'), valeur: data.email, type: 'email' },
      { locator: this.champMotDePasse, valeur: data.password },
      { locator: this.champPrenom, valeur: data.firstname },
      { locator: this.champNom, valeur: data.lastname },
      { locator: this.champAdresse, valeur: data.address1 },
      { locator: this.listePays, valeur: data.country, type: 'pays' },
      { locator: this.champEtat, valeur: data.state },
      { locator: this.champVille, valeur: data.city },
      { locator: this.champCodePostal, valeur: data.zipcode },
      { locator: this.champTelephone, valeur: data.mobile_number },
    ];
  }
}
