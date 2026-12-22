import { expect, type Locator, type Page, type APIResponse } from '@playwright/test';

export async function verifier_affichage(page: Page, title: RegExp | string): Promise<void> {
  await expect(page).toHaveTitle(title);
}

export async function verifier_element_visible(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible();
}

export async function verifier_element_cache(locator: Locator): Promise<void> {
  await expect(locator).toBeHidden();
}

export async function verifier_url(page: Page, pattern: RegExp): Promise<void> {
  await expect(page).toHaveURL(pattern);
}

export async function verifier_statut_reponse(response: APIResponse, status: number): Promise<void> {
  expect(response.status()).toBe(status);
}

export async function verifier_corps_reponse<T>(response: APIResponse, assertions: (body: T) => void): Promise<T> {
  const body = await response.json() as T;
  assertions(body);
  return body;
}

export async function verifier_reponse_api(
  response: APIResponse,
  options: {
    status: number;
    responseCode: number;
    message?: RegExp;
    arrayProperty?: 'products' | 'brands';
    requireArrayItems?: boolean;
  },
): Promise<void> {
  expect(response.status()).toBe(options.status);
  const body = await response.json() as {
    responseCode: number;
    message?: string;
    products?: unknown[];
    brands?: unknown[];
  };
  expect(body.responseCode).toBe(options.responseCode);
  if (options.message) expect(body.message).toMatch(options.message);
  if (options.arrayProperty) {
    expect(body[options.arrayProperty]).toBeInstanceOf(Array);
    if (options.requireArrayItems) expect(body[options.arrayProperty]?.length).toBeGreaterThan(0);
  }
}

export async function verifier_message_champ_obligatoire(locator: Locator, page: Page): Promise<void> {
  const validationMessage = () =>
    locator.evaluate((element: HTMLInputElement | HTMLSelectElement) => element.validationMessage);

  await expect.poll(validationMessage).toMatch(
    /fill out this field|select an item in the list|remplir ce champ|renseigner ce champ|sélectionner un élément/i,
  );
  await verifier_url(page, /\/signup\/?.*$/);
}

export async function verifier_champs_obligatoires(page: Page, locators: Locator[]): Promise<void> {
  for (const locator of locators) {
    await verifier_message_champ_obligatoire(locator, page);
  }
}

export async function verifier_message_validation(
  locator: Locator,
  page: Page,
  pattern: RegExp,
): Promise<void> {
  const validationMessage = () =>
    locator.evaluate((element: HTMLInputElement | HTMLTextAreaElement) => element.validationMessage);

  await expect.poll(validationMessage).toMatch(pattern);
  await expect(page).toHaveURL(/contact_us/);
}

export async function verifier_elements_requis(locators: Locator[]): Promise<void> {
  for (const locator of locators) {
    await expect(locator).toHaveJSProperty('required', true);
  }
}
