import { test } from '@playwright/test';
import * as path from 'path';
import { ConsentPage } from '../pages/consent-page';
import { ContactPage } from '../pages/contact-page';
import { HomePage } from '../pages/home-page';
import { NavigationPage } from '../pages/navigation-page';
import { bloquer_publicites } from '../support/ad-blocker';
import {
  verifier_affichage,
  verifier_element_cache,
  verifier_element_visible,
  verifier_message_validation,
  verifier_url,
} from '../utils/verifications';

test('@TEST-6.1 - formulaire Contact Us', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const contactPage = new ContactPage(page);

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page d’accueil est affichée
  await verifier_affichage(page, /Automation Exercise/);

  // Étape 4 : cliquer sur « Contact Us »
  await navigationPage.ouvrir_contact();
  await consentPage.fermer_si_present();

  // → résultat attendu : « GET IN TOUCH » est visible
  await verifier_element_visible(contactPage.titreGetInTouch);

  // Étape 6 : remplir le formulaire
  await contactPage.remplir_formulaire(
    'Test User',
    'test@example.com',
    'Test Subject',
    'This is a test message for the contact form.',
  );

  // Étape 7 : uploader un fichier
  const fichierTest = path.join(__dirname, '..', 'package.json');
  await contactPage.uploader_fichier(fichierTest);

  // Étapes 8 et 9 : cliquer sur « Submit » puis « OK » sur le confirm natif
  // (le « OK » est accepté dans ContactPage.soumettre)
  await contactPage.soumettre();

  // → résultat attendu : le message de succès est visible
  await verifier_element_visible(contactPage.messageSucces);

  // Étape 11 : cliquer sur « Home » et vérifier le retour à l’accueil
  await navigationPage.ouvrir_l_accueil();
  await consentPage.fermer_si_present();
  await verifier_url(page, /\/?.*automationexercise\.com\/?(?:#.*)?$/);
});

test('@TEST-6.2 - champs obligatoires du formulaire Contact Us', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const contactPage = new ContactPage(page);

  await homePage.ouvrir();
  await consentPage.fermer_si_present();
  await navigationPage.ouvrir_contact();
  await consentPage.fermer_si_present();
  await verifier_element_visible(contactPage.titreGetInTouch);

  // Étape : soumettre un formulaire vide
  await contactPage.soumettre();
  await verifier_url(page, /contact_us/);
  await verifier_element_cache(contactPage.messageSucces);
});

test('@TEST-6.3 - adresse email invalide dans le formulaire Contact Us', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const contactPage = new ContactPage(page);

  await homePage.ouvrir();
  await consentPage.fermer_si_present();
  await navigationPage.ouvrir_contact();
  await consentPage.fermer_si_present();

  await contactPage.remplir_formulaire(
    'Test User',
    'adresse-invalide',
    'Test Subject',
    'This is a test message for the contact form.',
  );

  // Étape : soumettre une adresse email invalide
  await contactPage.soumettre();
  await verifier_message_validation(
    contactPage.champEmail,
    page,
    /@|email|e-mail|adresse/i,
  );
  await verifier_element_cache(contactPage.messageSucces);
});

test('@TEST-6.4 - refuser le dialogue de confirmation du formulaire Contact Us', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const contactPage = new ContactPage(page);

  await homePage.ouvrir();
  await consentPage.fermer_si_present();
  await navigationPage.ouvrir_contact();
  await consentPage.fermer_si_present();

  await contactPage.remplir_formulaire(
    'Test User',
    'test@example.com',
    'Test Subject',
    'This is a test message for the contact form.',
  );

  // Étape : soumettre puis refuser le dialogue « Press OK to proceed! »
  await contactPage.soumettre_en_refusant_dialogue();

  await verifier_url(page, /contact_us/);
  await verifier_element_cache(contactPage.messageSucces);
});

test('@TEST-6.5 - soumettre un formulaire vide', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const contactPage = new ContactPage(page);

  await homePage.ouvrir();
  await consentPage.fermer_si_present();
  await navigationPage.ouvrir_contact();
  await consentPage.fermer_si_present();

  // Étape : soumettre un formulaire vide
  await contactPage.soumettre();
  await verifier_url(page, /contact_us/);
  await verifier_element_cache(contactPage.messageSucces);
});

test.afterEach(async ({ page }) => {
  await page.close();
});
