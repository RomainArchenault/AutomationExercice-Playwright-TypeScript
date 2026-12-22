import { test } from '@playwright/test';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { NavigationPage } from '../pages/navigation-page';
import { ProductDetailPage } from '../pages/product-detail-page';
import { ProductsPage } from '../pages/products-page';
import { un_produit_de_test } from '../data/jdd_produits';
import { bloquer_publicites } from '../support/ad-blocker';
import {
  verifier_affichage,
  verifier_element_visible,
  verifier_url,
} from '../utils/verifications';

test('@TEST-8.1 - vérifier tous les produits et la page détail produit', async ({ page }) => {
  await bloquer_publicites(page);
  const consentPage = new ConsentPage(page);
  const homePage = new HomePage(page);
  const navigationPage = new NavigationPage(page);
  const productsPage = new ProductsPage(page);
  const productDetailPage = new ProductDetailPage(page);
  const produit = un_produit_de_test();

  // Étape 1 : lancer le navigateur (pris en charge par Playwright)
  // Étape 2 : naviguer vers la page d’accueil
  await homePage.ouvrir();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page d’accueil est affichée
  await verifier_affichage(page, /Automation Exercise/);

  // Étape 4 : cliquer sur « Products »
  await navigationPage.ouvrir_les_produits();
  await consentPage.fermer_si_present();

  // → résultat attendu : la page « All Products » est affichée
  await verifier_url(page, /\/products\/?.*$/);
  await verifier_element_visible(productsPage.titreTousLesProduits);

  // → résultat attendu : la liste des produits est visible
  await productsPage.verifier_liste_visible(produit.nom);

  // Étape 7 : cliquer sur « View Product » du produit choisi
  await productsPage.voir_produit(produit.nom);

  // → résultat attendu : la page détail produit est affichée
  await verifier_url(page, /\/product_details\/\d+/);

  // Étape 9 : vérifier que les détails du produit sont visibles
  await verifier_element_visible(productDetailPage.nomProduit);
  await verifier_element_visible(productDetailPage.categorie);
  await verifier_element_visible(productDetailPage.prix);
  await verifier_element_visible(productDetailPage.disponibilite);
  await verifier_element_visible(productDetailPage.condition);
  await verifier_element_visible(productDetailPage.marque);
});

test.afterEach(async ({ page }) => {
  await page.close();
});
