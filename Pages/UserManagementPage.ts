
import { Page, expect } from '@playwright/test';

export class UserManagementPage {

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/tracker/user-management');
  }

  async verifyUserManagement() {
    await expect(this.page).toHaveURL(/user-management/);

    await expect(
      this.page.getByRole('heading', { name: 'User Management', exact: true })
    ).toBeVisible();
  }
}





