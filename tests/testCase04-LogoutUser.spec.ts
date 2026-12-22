import { test } from '@playwright/test';
import { un_nouveau_compte } from '../data/db_accounts';
import { AccountPage } from '../pages/account-page';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { LoginPage } from '../pages/login-page';
import { NavigationPage } from '../pages/navigation-page';
import { bloquer_publicites } from '../support/ad-blocker';
import { AutomationExerciseApi } from '../support/api-client';
import { verifier_affichage, verifier_element_visible, verifier_reponse_api, verifier_url } from '../utils/verifications';

test('@TEST-4.1 - déconnexion utilisateur', async ({ page, request }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);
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

    // → résultat attendu : « Login to your account » est visible
    await verifier_element_visible(loginPage.titreConnexion);

    // Étape 6 : saisir l’email et le mot de passe corrects
    await loginPage.saisir_identifiants(account.email, account.password);

    // Étape 7 : cliquer sur « Login »
    await loginPage.soumettre_connexion();

    // → résultat attendu : « Logged in as username » est visible
    await verifier_element_visible(accountPage.message_identifie_en_tant_que(account.name));

    // Étape 9 : cliquer sur « Logout »
    await accountPage.se_deconnecter();

    // → résultat attendu : l’utilisateur est redirigé vers la page de connexion
    await verifier_url(page, /\/login\/?.*$/);
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test.afterEach(async ({ page }) => {
  await page.close();
});
