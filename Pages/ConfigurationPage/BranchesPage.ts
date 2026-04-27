import { Page, expect } from '@playwright/test';

export class BranchesPage {
  constructor(private page: Page) {}

  async goto() {
  await this.page.goto('/tracker/groups');
}
  async verifyBranches() {
    await expect(this.page).toHaveURL(/groups/);

    await expect(
      this.page.getByRole('heading', { name: 'Branches', exact: true })
    ).toBeVisible();

    await expect(this.page.locator('table')).toBeVisible();
  }

  async searchDevice(branchName: string) {
    await this.page.getByPlaceholder(/search/i).fill(branchName);
    await this.page.keyboard.press('Enter');
  }
  
  async verifySearchResult(branchName: string) {
    await expect(this.page.locator('table')).toContainText(branchName);
  }

  async addBranch(branchName: string, radius: string, branchId?: string, latitude?: string, longitude?: string)
   {
    await this.page.getByRole('button', { name: 'Add Branch' }).click();
    await this.page.getByRole('textbox', { name: 'Branch Name' }).fill(branchName);

    if (branchId) {
      await this.page.getByRole('textbox', { name: 'Branch ID/Code (Optional)' }).fill(branchId);
    }
    await this.page.getByRole('textbox', { name: 'Radius (m)' }).fill(radius);
    
    if (latitude) {
      await this.page.getByRole('textbox', { name: 'Latitude (Optional)' }).fill(latitude);
    }
    if (longitude) {
      await this.page.getByRole('textbox', { name: 'Longitude (Optional)' }).fill(longitude);
    }
    await this.page.getByRole('button', { name: 'Save' }).click();
  }
  async closeModal() {
    await this.page.getByRole('button', { name: '✕' }).click();
  }}

