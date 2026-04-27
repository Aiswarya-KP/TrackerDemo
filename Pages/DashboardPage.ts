
import { Page, expect } from '@playwright/test';

export class DashboardPage {

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/tracker/dashboard');
  }

  async verifyDashboard() {
    await expect(this.page).toHaveURL(/dashboard/);

    await expect(
      this.page.getByRole('heading', { name: 'Dashboard', exact: true })
    ).toBeVisible();
  }
}





