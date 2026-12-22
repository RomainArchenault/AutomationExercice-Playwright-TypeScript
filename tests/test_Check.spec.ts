import { test } from '@playwright/test';
import { ConsentPage } from '../pages/consent-page';
import { HomePage } from '../pages/home-page';
import { bloquer_publicites } from '../support/ad-blocker';
import { verifier_affichage } from '../utils/verifications';

test.describe('TEST-EXAMPLE - chargement de la page d’accueil', () => {
  test('TEST-EXAMPLE - chargement de la page d’accueil', async ({ page }) => {
    await bloquer_publicites(page);
    const consentPage = new ConsentPage(page);
    const homePage = new HomePage(page);

    // Étape 1 : ouvrir la page d’accueil
    await homePage.ouvrir();
    await consentPage.fermer_si_present();

    // → résultat attendu : la page d’accueil est affichée
    await verifier_affichage(page, /Automation Exercise/);
  });
});
