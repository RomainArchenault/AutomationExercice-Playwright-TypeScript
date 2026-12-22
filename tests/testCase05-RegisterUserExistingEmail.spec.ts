import { test } from '@playwright/test';
import { un_nouveau_compte } from '../data/db_accounts';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { NavigationPage } from '../pages/navigation-page';
import { SignupPage } from '../pages/signup-page';
import { bloquer_publicites } from '../support/ad-blocker';
import { AutomationExerciseApi } from '../support/api-client';
import { verifier_affichage, verifier_element_visible, verifier_reponse_api } from '../utils/verifications';

test('@TEST-5.1 - inscription avec un email déjà existant', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const account = un_nouveau_compte();
  const api = new AutomationExerciseApi(request);
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    // Étape 1 : lancer le navigateur (pris en charge par Playwright)
    // Étape 2 : naviguer vers la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // → résultat attendu : la page d’accueil est affichée
    await verifier_affichage(page, /Automation Exercise/);

    // Étape 4 : cliquer sur « Signup / Login »
    await navigationPage.ouvrir_la_connexion();
    await consentPage.fermer_si_present();

    // → résultat attendu : « New User Signup! » est visible
    await verifier_element_visible(signupPage.titreInscription);

    // Étape 6 : saisir le nom et un email déjà enregistré
    await signupPage.saisir_inscription(account.name, account.email);

    // Étape 7 : cliquer sur « Signup »
    await signupPage.soumettre_inscription();

    // → résultat attendu : le message d’erreur « Email Address already exist! » est visible
    await verifier_element_visible(signupPage.messageErreurEmailExistante);
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test('@TEST-5.2 - refuser un email existant avec un nom différent', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const existingAccount = un_nouveau_compte();
  const otherAccount = un_nouveau_compte();
  const api = new AutomationExerciseApi(request);
  const created = await api.createAccount(existingAccount);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    // Étape 1 : naviguer vers la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // Étape 2 : ouvrir le formulaire d’inscription
    await navigationPage.ouvrir_la_connexion();
    await consentPage.fermer_si_present();
    await verifier_element_visible(signupPage.titreInscription);

    // Étape 3 : saisir un autre nom avec l’adresse déjà enregistrée
    await signupPage.saisir_inscription(otherAccount.name, existingAccount.email);

    // Étape 4 : soumettre l’inscription
    await signupPage.soumettre_inscription();

    // → résultat attendu : l’adresse existante est refusée
    await verifier_element_visible(signupPage.messageErreurEmailExistante);
  } finally {
    await api.deleteAccount({ email: existingAccount.email, password: existingAccount.password });
  }
});

test('@TEST-5.3 - conserver le compte après le refus d’un email existant', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const account = un_nouveau_compte();
  const api = new AutomationExerciseApi(request);
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    // Étape 1 : naviguer vers la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // Étape 2 : ouvrir le formulaire d’inscription
    await navigationPage.ouvrir_la_connexion();
    await consentPage.fermer_si_present();
    await verifier_element_visible(signupPage.titreInscription);

    // Étape 3 : soumettre une inscription avec l’adresse déjà enregistrée
    await signupPage.saisir_inscription(account.name, account.email);
    await signupPage.soumettre_inscription();

    // → résultat attendu : l’adresse existante est refusée
    await verifier_element_visible(signupPage.messageErreurEmailExistante);

    // Étape 4 : vérifier que les identifiants du compte initial fonctionnent toujours
    const login = await api.verifyLogin({ email: account.email, password: account.password });
    await verifier_reponse_api(login, { status: 200, responseCode: 200, message: /user exists/i });
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test('@TEST-5.4 - corriger un email existant et poursuivre l’inscription', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const existingAccount = un_nouveau_compte();
  const correctedAccount = un_nouveau_compte();
  const api = new AutomationExerciseApi(request);
  const created = await api.createAccount(existingAccount);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    // Étape 1 : naviguer vers la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // Étape 2 : ouvrir le formulaire d’inscription
    await navigationPage.ouvrir_la_connexion();
    await consentPage.fermer_si_present();
    await verifier_element_visible(signupPage.titreInscription);

    // Étape 3 : soumettre une inscription avec l’adresse déjà enregistrée
    await signupPage.saisir_inscription(existingAccount.name, existingAccount.email);
    await signupPage.soumettre_inscription();
    await verifier_element_visible(signupPage.messageErreurEmailExistante);

    // Étape 4 : remplacer l’adresse par une adresse unique et soumettre à nouveau
    await signupPage.saisir_inscription(correctedAccount.name, correctedAccount.email);
    await signupPage.soumettre_inscription();

    // → résultat attendu : le formulaire des informations du compte est affiché
    await verifier_element_visible(signupPage.champMotDePasse);

    // Étape 5 : renseigner les informations obligatoires du compte
    await signupPage.renseigner_compte(correctedAccount, true);
    await signupPage.renseigner_adresse(correctedAccount, true);
    await signupPage.creer_le_compte();

    // → résultat attendu : le compte est créé
    await verifier_element_visible(signupPage.titreCompteCree);
  } finally {
    await api.deleteAccount({ email: correctedAccount.email, password: correctedAccount.password });
    await api.deleteAccount({ email: existingAccount.email, password: existingAccount.password });
  }
});

test('@TEST-5.5 - accepter un email existant avec une casse différente', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const signupPage = new SignupPage(page);
  const account = un_nouveau_compte();
  const caseVariantAccount = un_nouveau_compte();
  caseVariantAccount.email = account.email.toUpperCase();
  const api = new AutomationExerciseApi(request);
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    // Étape 1 : naviguer vers la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // Étape 2 : ouvrir le formulaire d’inscription
    await navigationPage.ouvrir_la_connexion();
    await consentPage.fermer_si_present();
    await verifier_element_visible(signupPage.titreInscription);

    // Étape 3 : saisir l’adresse existante en majuscules
    await signupPage.saisir_inscription(caseVariantAccount.name, caseVariantAccount.email);
    await signupPage.soumettre_inscription();

    // → résultat attendu : le formulaire des informations du compte est affiché
    await verifier_element_visible(signupPage.champMotDePasse);

    // Étape 4 : renseigner les informations obligatoires du compte
    await signupPage.renseigner_compte(caseVariantAccount, true);
    await signupPage.renseigner_adresse(caseVariantAccount, true);
    await signupPage.creer_le_compte();

    // → résultat attendu : le compte avec une casse différente est créé
    await verifier_element_visible(signupPage.titreCompteCree);
  } finally {
    await api.deleteAccount({ email: caseVariantAccount.email, password: caseVariantAccount.password });
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test.afterEach(async ({ page }) => {
  await page.close();
});
