import { test } from '@playwright/test';
import { AccountPage } from '../pages/account-page';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { NavigationPage } from '../pages/navigation-page';
import { SignupPage } from '../pages/signup-page';
import { un_nouveau_compte } from '../data/db_accounts';
import { bloquer_publicites } from '../support/ad-blocker';
import { verifier_affichage, verifier_element_visible, verifier_message_champ_obligatoire } from '../utils/verifications';

test('@TEST-1.1 - création et suppression d’un compte', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const accountPage = new AccountPage(page);
  const account = un_nouveau_compte();

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page d’accueil est affichée
  await verifier_affichage(page, /Automation Exercise/);

  // Étape 3 : cliquer sur « Signup / Login »
  await navigationPage.ouvrir_la_connexion();

  // → résultat attendu : « Signup / Login » est visible
  await verifier_element_visible(signupPage.titreInscription);

  // Étape 4 : saisir le nom et l’email
  await signupPage.saisir_inscription(account.name, account.email);

  // Étape 5 : cliquer sur « Sign up »
  await signupPage.soumettre_inscription();

  // Étape 6 : renseigner les informations du compte
  await signupPage.renseigner_compte(account);

  // Étape 7 : renseigner l’adresse
  await signupPage.renseigner_adresse(account);

  // Étape 8 : cliquer sur « Create account »
  await signupPage.creer_le_compte();

  // → résultat attendu : « YOUR ACCOUNT CREATED! » est visible
  await verifier_element_visible(signupPage.titreCompteCree);

  // Étape 9 : cliquer sur « Continue »
  await accountPage.continuer();
  await consentPage.fermer_si_present();

  // → résultat attendu : « Logged in as username » est visible
  await verifier_element_visible(accountPage.message_identifie_en_tant_que(account.name));
  await verifier_element_visible(accountPage.lienDeconnexion);
  await verifier_element_visible(accountPage.lienSupprimerCompte);

  // Étape 10 : cliquer sur « Delete Account »
  await accountPage.supprimer_le_compte();

  // → résultat attendu : « ACCOUNT DELETED! » est visible
  await verifier_element_visible(accountPage.messageCompteSupprime);

  // Étape 11 : cliquer sur « Continue »
  await accountPage.continuer();

  // → résultat attendu : le lien « Login » est visible
  await verifier_element_visible(navigationPage.lienConnexion);
});

test('@TEST-1.2 - validation du mot de passe obligatoire', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const account = un_nouveau_compte();

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // Étape 3 : cliquer sur « Signup / Login »
  await navigationPage.ouvrir_la_connexion();

  // Étape 4 : saisir le nom et l’email
  await signupPage.saisir_inscription(account.name, account.email);

  // Étape 5 : cliquer sur « Sign up »
  await signupPage.soumettre_inscription();

  // Étape 6 : renseigner les informations du compte
  await signupPage.renseigner_compte(account);

  // Étape 7 : renseigner l’adresse
  await signupPage.renseigner_adresse(account);

  // Étape 8 : vider le mot de passe
  await signupPage.vider_mot_de_passe();

  // Étape 9 : cliquer sur « Create account »
  await signupPage.creer_le_compte();

  // → résultat attendu : un message d’erreur indique que le mot de passe est obligatoire
  await verifier_message_champ_obligatoire(signupPage.champMotDePasse, page);

  // Étape 10 : restaurer le mot de passe
  await signupPage.restaurer_mot_de_passe(account.password);

  // Étape 11 : cliquer sur « Create account »
  await signupPage.creer_le_compte();

  // → résultat attendu : « YOUR ACCOUNT CREATED! » est visible
  await verifier_element_visible(signupPage.titreCompteCree);
});

test('@TEST-1.3 - création avec les champs obligatoires uniquement', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const accountPage = new AccountPage(page);
  const account = un_nouveau_compte();

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page d’accueil est affichée
  await verifier_affichage(page, /Automation Exercise/);

  // Étape 3 : cliquer sur « Signup / Login »
  await navigationPage.ouvrir_la_connexion();

  // Étape 4 : saisir le nom et l’email
  await signupPage.saisir_inscription(account.name, account.email);

  // Étape 5 : cliquer sur « Sign up »
  await signupPage.soumettre_inscription();

  // Étape 6 : renseigner uniquement les informations obligatoires du compte
  await signupPage.renseigner_compte(account, true);

  // Étape 7 : renseigner uniquement l’adresse obligatoire
  await signupPage.renseigner_adresse(account, true);

  // Étape 8 : cliquer sur « Create account »
  await signupPage.creer_le_compte();

  // → résultat attendu : « YOUR ACCOUNT CREATED! » est visible
  await verifier_element_visible(signupPage.titreCompteCree);

  // Étape 9 : cliquer sur « Continue »
  await accountPage.continuer();
  await consentPage.fermer_si_present();

  // Étape 10 : cliquer sur « Delete Account »
  await accountPage.supprimer_le_compte();

  // → résultat attendu : « ACCOUNT DELETED! » est visible
  await verifier_element_visible(accountPage.messageCompteSupprime);
});

test.afterEach(async ({ page }) => {
  await page.close();
});
