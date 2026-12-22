import { test } from '@playwright/test';
import { un_nouveau_compte } from '../data/db_accounts';
import { AccountPage } from '../pages/account-page';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { LoginPage } from '../pages/login-page';
import { NavigationPage } from '../pages/navigation-page';
import { bloquer_publicites } from '../support/ad-blocker';
import { AutomationExerciseApi } from '../support/api-client';
import { verifier_affichage, verifier_element_cache, verifier_element_visible, verifier_reponse_api } from '../utils/verifications';

test('@TEST-3.1 - connexion avec un email et un mot de passe incorrects', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const loginPage = new LoginPage(page);

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page d’accueil est affichée
  await verifier_affichage(page, /Automation Exercise/);

  // Étape 4 : cliquer sur « Signup / Login »
  await navigationPage.ouvrir_la_connexion();
  await consentPage.fermer_si_present();

  // → résultat attendu : « Login to your account » est visible
  await verifier_element_visible(loginPage.titreConnexion);

  // Étape 6 : saisir un email et un mot de passe incorrects
  await loginPage.saisir_identifiants('email_incorrect@example.com', 'motdepasse_incorrect');

  // Étape 7 : cliquer sur « Login »
  await loginPage.soumettre_connexion();

  // → résultat attendu : le message d’erreur « Your email or password is incorrect! » est visible
  await verifier_element_visible(loginPage.messageErreur);
});

test('@TEST-3.2 - mauvaise adresse email avec un mot de passe existant', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const loginPage = new LoginPage(page);
  const account = un_nouveau_compte();
  const api = new AutomationExerciseApi(request);
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    // Étape 1 : lancer le navigateur (pris en charge par Playwright)
    // Étape 2 : naviguer vers la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // Étape 4 : cliquer sur « Signup / Login »
    await navigationPage.ouvrir_la_connexion();

    // Étape 6 : saisir une adresse email incorrecte avec le mot de passe existant
    await loginPage.saisir_identifiants(`email_incorrect-${account.email}`, account.password);

    // Étape 7 : cliquer sur « Login »
    await loginPage.soumettre_connexion();

    // → résultat attendu : le message d’erreur « Your email or password is incorrect! » est visible
    await verifier_element_visible(loginPage.messageErreur);
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test('@TEST-3.3 - adresse email correcte avec un mauvais mot de passe', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const loginPage = new LoginPage(page);
  const account = un_nouveau_compte();
  const api = new AutomationExerciseApi(request);
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    // Étape 1 : lancer le navigateur (pris en charge par Playwright)
    // Étape 2 : naviguer vers la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // Étape 4 : cliquer sur « Signup / Login »
    await navigationPage.ouvrir_la_connexion();

    // Étape 6 : saisir l’adresse email correcte avec un mauvais mot de passe
    await loginPage.saisir_identifiants(account.email, 'motdepasse_incorrect');

    // Étape 7 : cliquer sur « Login »
    await loginPage.soumettre_connexion();

    // → résultat attendu : le message d’erreur « Your email or password is incorrect! » est visible
    await verifier_element_visible(loginPage.messageErreur);
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test('@TEST-3.4 - une connexion incorrecte ne donne aucun accès utilisateur', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // Étape 3 : ouvrir la connexion
  await navigationPage.ouvrir_la_connexion();

  // Étape 4 : saisir des identifiants incorrects
  await loginPage.saisir_identifiants('email_incorrect@example.com', 'motdepasse_incorrect');

  // Étape 5 : soumettre la connexion
  await loginPage.soumettre_connexion();

  // → résultat attendu : l’erreur de connexion est visible
  await verifier_element_visible(loginPage.messageErreur);

  // → résultat attendu : aucun lien utilisateur connecté n’est affiché
  await verifier_element_cache(accountPage.lienDeconnexion);
  await verifier_element_visible(navigationPage.lienConnexion);
});

test.afterEach(async ({ page }) => {
  await page.close();
});
