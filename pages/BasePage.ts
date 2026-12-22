import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async cliquer(locator: Locator): Promise<void> {
    await locator.click();
  }

  async saisir(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async choisir(locator: Locator, value: string): Promise<void> {
    await locator.selectOption(value);
  }

  async selectionner(locator: Locator): Promise<void> {
    await locator.check();
  }

  async cocher(locator: Locator, checked: boolean): Promise<void> {
    await locator.setChecked(checked);
  }

  async verifier_element_actif(locator: Locator): Promise<void> {
    await expect(locator).toBeEnabled();
  }

  async verifier_valeur_saisie(locator: Locator, value: string): Promise<void> {
    await expect(locator).toHaveValue(value);
  }
}
