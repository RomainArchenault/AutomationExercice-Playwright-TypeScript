import { test } from '@playwright/test';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { LoginPage } from '../pages/login-page';
import { NavigationPage } from '../pages/navigation-page';
import { bloquer_publicites } from '../support/ad-blocker';
import { verifier_affichage, verifier_element_visible } from '../utils/verifications';

test('TEST-3 - connexion avec un email et un mot de passe incorrects', async ({ page }) => {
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

test.afterEach(async ({ page }) => {
  await page.close();
});
