import { test } from '@playwright/test';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { NavigationPage } from '../pages/navigation-page';
import { TestCasesPage } from '../pages/test-cases-page';
import { bloquer_publicites } from '../support/ad-blocker';
import {
  verifier_affichage,
  verifier_element_cache,
  verifier_element_visible,
  verifier_url,
} from '../utils/verifications';

test('@TEST-7.1 - vérifier la page Test Cases', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const testCasesPage = new TestCasesPage(page);

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page d’accueil est affichée
  await verifier_affichage(page, /Automation Exercise/);

  // Étape 4 : cliquer sur « Test Cases »
  await navigationPage.ouvrir_les_cas_de_test();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page des cas de test est affichée
  await verifier_url(page, /\/test_cases\/?.*$/);
  await verifier_element_visible(testCasesPage.titreTestCases);
});

test('@TEST-7.2 - ouvrir le détail de chaque cas de test', async ({ page }) => {
  test.setTimeout(120000);
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const testCasesPage = new TestCasesPage(page);

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // Étape 4 : cliquer sur « Test Cases »
  await navigationPage.ouvrir_les_cas_de_test();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page des cas de test est affichée
  await verifier_url(page, /\/test_cases\/?.*$/);

  // Étape 5 : pour chaque cas de test, vérifier qu'il est masqué puis l'ouvrir
  for (let numero = 1; numero <= 26; numero++) {
    // → résultat attendu : le détail est masqué initialement
    await verifier_element_cache(testCasesPage.detail_cas_de_test(numero));

    // Ouvrir le détail
    await testCasesPage.ouvrir_cas_de_test(numero);

    // → résultat attendu : le détail du cas de test est visible
    await verifier_element_visible(testCasesPage.detail_cas_de_test(numero));
  }
});

test.afterEach(async ({ page }) => {
  await page.close();
});
