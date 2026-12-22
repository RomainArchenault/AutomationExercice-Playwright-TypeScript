import type { Page } from '@playwright/test';

/**
 * Bloque les requêtes vers les domaines de publicité.
 * À appeler au début de chaque test avec la page fournie par Playwright.
 */
export async function bloquer_publicites(page: Page): Promise<void> {
  await page.route((url) => {
    const hostname = url.hostname.toLowerCase();
    const isAdHost = /(^|\.)(googleads|googlesyndication|doubleclick|googletagservices|googletagmanager|adservice|fundingchoicesmessages)\./i.test(hostname);
    const isGoogleAdPath = /(^|\.)google\.[a-z.]+$/.test(hostname) && /\/(?:pagead|ads|adsid|adview)\//.test(url.pathname);
    return isAdHost || isGoogleAdPath;
  }, (route) => route.abort());
}
