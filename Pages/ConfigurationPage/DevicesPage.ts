
import { Page, expect } from '@playwright/test';

export class DevicesPage {
  constructor(private page: Page) {}

  async goto() {
  await this.page.goto('/tracker/devices');
}
  async verifyDevices() {
    await expect(this.page).toHaveURL(/devices/);

    await expect(
      this.page.getByRole('heading', { name: 'Devices', exact: true })
    ).toBeVisible();

    await expect(this.page.locator('table')).toBeVisible();
  }
}


