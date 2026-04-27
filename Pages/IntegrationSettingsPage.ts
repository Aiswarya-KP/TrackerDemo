import { Page, expect } from '@playwright/test';

export class IntegrationSettingsPage {

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/tracker/integration-settings');
  }

  async verifyIntegrationSettings() {
    await expect(this.page).toHaveURL(/integration-settings/);

    await expect(
      this.page.getByRole('heading', { name: 'Integration Settings', exact: true })
    ).toBeVisible();
  }
}