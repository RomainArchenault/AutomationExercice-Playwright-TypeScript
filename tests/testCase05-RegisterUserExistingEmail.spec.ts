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

test.afterEach(async ({ page }) => {
  await page.close();
});
