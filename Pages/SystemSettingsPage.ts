import { Page, expect } from '@playwright/test';

export class SystemSettingsPage {

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/tracker/system-settings');
  }

  async verifySystemSettings() {
    await expect(this.page).toHaveURL(/system-settings/);

    await expect(
      this.page.getByRole('heading', { name: 'System Settings', exact: true })
    ).toBeVisible();
  }
}