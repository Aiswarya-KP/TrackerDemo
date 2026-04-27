
import { Page, expect } from '@playwright/test';

export class AssetTrackingPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/tracker/asset-tracking');
  }

  async verifyAssetTracking() {
    await expect(this.page).toHaveURL(/asset-tracking/);

    await expect(
      this.page.getByRole('heading', { name: 'Asset Tracking', exact: true })
    ).toBeVisible();

    await expect(this.page.locator('table')).toBeVisible();
  
  }
  // SEARCH FUNCTION
  async searchDevice(deviceName: string) {
    await this.page.getByPlaceholder(/search/i).fill(deviceName);
    await this.page.keyboard.press('Enter');
  }

  async verifySearchResult(deviceName: string) {
    await expect(this.page.locator('table')).toContainText(deviceName);
  }

  // BRANCH FILTER
  async filterByBranch(branchName: string) {
    await this.page.getByRole('button', { name: /branch/i }).click();
    await this.page.getByLabel(branchName).check();
  }

  // STATUS FILTER
  async filterByStatus(status: string) {
  await this.page.getByRole('button', { name: /status/i }).click();
  await this.page.locator(`text=${status}`).first().click();
}
  // COLUMN TOGGLE
  // async toggleColumn(columnName: string) {
  //   await this.page.getByRole('button', { name: /columns/i }).click();
  //   await this.page.getByLabel(columnName).click();
  // }
  async setColumns(columnsToKeep: string[]) {
  await this.page.getByRole('button', { name: /columns/i }).click();

  const allColumns = [
    'Tag ID',
    'Branch Name',
    'Battery Level',
    'Stay Duration',
    'Device Location',
    'Tag Status',
    'Last Activity',
    'Location',
    'Location Address'
  ];

  for (const column of allColumns) {
    const checkbox = this.page.getByLabel(column, { exact: true }); // FIX

    if (columnsToKeep.includes(column)) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }
}
// COLUMN TOGGLE uncheck
async uncheckColumns(columnsToRemove: string[]) {
  await this.page.getByRole('button', { name: /columns/i }).click();

  const allColumns = [
    'Tag ID',
    'Branch Name',
    'Battery Level',
    'Stay Duration',
    'Device Location',
    'Tag Status',
    'Last Activity',
    'Location',
    'Location Address'
  ];

  for (const column of allColumns) {
    const checkbox = this.page.getByLabel(column, { exact: true });

    if (columnsToRemove.includes(column)) {
      await checkbox.uncheck(); // remove
    } else {
      await checkbox.check();   // keep
    }
  }
}
}
