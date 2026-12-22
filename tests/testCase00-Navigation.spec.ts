import { test } from '@playwright/test';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { NavigationPage } from '../pages/navigation-page';
import { bloquer_publicites } from '../support/ad-blocker';
import { verifier_affichage, verifier_url } from '../utils/verifications';

test.describe('TEST-INITIAL - navigation principale', () => {
  test('TEST-INITIAL - navigation principale', async ({ page }) => {
    await bloquer_publicites(page);
    const consentPage = new ConsentPage(page);
    const homePage = new HomePage(page);
    const navigationPage = new NavigationPage(page);

    // Étape 1 : ouvrir la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // → résultat attendu : la page d’accueil est affichée
    await verifier_affichage(page, /Automation Exercise/);

    // Étape 2 : ouvrir l’accueil depuis la navigation
    await navigationPage.ouvrir_l_accueil();
    await consentPage.fermer_si_present();

    // → résultat attendu : l’adresse de la page d’accueil est affichée
    await verifier_url(page, /\/?.*automationexercise\.com\/?(?:#.*)?$/);

    // Étape 3 : ouvrir la liste des produits
    await navigationPage.ouvrir_les_produits();

    // → résultat attendu : la liste des produits est affichée
    await verifier_url(page, /\/products\/?.*$/);

    // Étape 4 : ouvrir le panier
    await navigationPage.ouvrir_le_panier();

    // → résultat attendu : la page du panier est affichée
    await verifier_url(page, /\/view_cart\/?.*$/);

    // Étape 5 : ouvrir la page de connexion
    await navigationPage.ouvrir_la_connexion();

    // → résultat attendu : la page de connexion est affichée
    await verifier_url(page, /\/login\/?.*$/);

    // Étape 6 : ouvrir les cas de test
    await navigationPage.ouvrir_les_cas_de_test();

    // → résultat attendu : la page des cas de test est affichée
    await verifier_url(page, /\/test_cases\/?.*$/);

    // Étape 7 : ouvrir la section API
    await navigationPage.ouvrir_l_api();

    // → résultat attendu : la liste des API est affichée
    await verifier_url(page, /\/api_list\/?.*$/);

    // Étape 8 : ouvrir les tutoriels vidéo
    await navigationPage.ouvrir_les_tutoriels_video();

    // → résultat attendu : les tutoriels vidéo sont ouverts
    await verifier_url(page, /youtube\.com/);

    // Étape 9 : revenir à la page précédente
    await navigationPage.revenir_des_tutoriels_video();

    // → résultat attendu : le site Automation Exercise est affiché
    await verifier_url(page, /automationexercise\.com/);

    // Étape 10 : ouvrir la page de contact
    await navigationPage.ouvrir_contact();

    // Étape 11 : ouvrir le site Web d’automatisation
    await navigationPage.ouvrir_le_site_automatisation();
  });
});

test.afterEach(async ({ page }) => {
  await page.close();
});
