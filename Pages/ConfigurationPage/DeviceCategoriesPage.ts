
import { Page, expect } from '@playwright/test';

export class DeviceCategoriesPage {
  constructor(private page: Page) {}

  async goto() {
  await this.page.goto('/tracker/device-categories');
}
  async verifyDeviceCategories() {
    await expect(this.page).toHaveURL(/device-categories/);

    await expect(
      this.page.getByRole('heading', { name: 'Device Categories', exact: true })
    ).toBeVisible();

    await expect(this.page.locator('table')).toBeVisible();
  }
}

