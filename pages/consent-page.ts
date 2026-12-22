import type { Frame, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ConsentPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async fermer_si_present(): Promise<void> {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const dismissed = await this.fermer_un_consentement_si_present();
      if (!dismissed) return;
    }
  }

  private async fermer_un_consentement_si_present(): Promise<boolean> {
    const labels = [/Reject all/i, /^Consent$/i, /Close ad/i, /Accept all/i];

    for (const name of labels) {
      for (const frame of this.page.frames()) {
        const button = this.trouver_bouton(frame, name);
        try {
          if ((await button.count()) === 0) continue;
          await this.cliquer(button);
          return true;
        } catch (error) {
          if (
            error instanceof Error &&
            (error.message.includes('Frame was detached') ||
              error.message.includes('Target page, context or browser has been closed'))
          ) {
            return false;
          }
          throw error;
        }
      }
    }

    return false;
  }

  private trouver_bouton(frame: Frame, name: RegExp) {
    return frame.getByRole('button', { name });
  }
}
