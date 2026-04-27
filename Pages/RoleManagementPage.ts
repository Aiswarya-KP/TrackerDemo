import { Page, expect } from '@playwright/test';

export class RoleManagementPage {

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/tracker/role-management');
  }

  async verifyRoleManagement() {
    await expect(this.page).toHaveURL(/role-management/);

    await expect(
      this.page.getByRole('heading', { name: 'Role Management', exact: true })
    ).toBeVisible();
  }
}