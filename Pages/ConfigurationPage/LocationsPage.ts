
import { Page, expect } from '@playwright/test';

export class LocationsPage {
  constructor(private page: Page) {}

  async goto() {
  await this.page.goto('/tracker/locations');
}
  async verifyLocations() {
    await expect(this.page).toHaveURL(/locations/);

    await expect(
      this.page.getByRole('heading', { name: 'Locations', exact: true })
    ).toBeVisible();

    await expect(this.page.locator('table')).toBeVisible();
  }
}

