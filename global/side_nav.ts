
import { Page } from '@playwright/test';

export class SideNav {
  constructor(private page: Page) {}

  async waitForDashboard() {
    await this.page.waitForURL(/dashboard/);
  }

  async clickAssetTracking() {
    await this.page.goto('/tracker/asset-tracking');
  }

  async expandConfiguration() {
    await this.page.locator('text=Configuration').click();
  }

  async clickBranches() {
    await this.page.goto('/tracker/groups');
  }

  async clickDevices() {
    await this.page.goto('/tracker/devices');
  }

  async clickTags() {
    await this.page.goto('/tracker/tags-management');
  }

  async clickLocations() {
    await this.page.goto('/tracker/locations');
  }

  async clickDeviceCategories(){
    await this.page.goto('/tracker/device-categories');
  }

  async clickUserManagement(){
    await this.page.goto('/tracker/user-management');
  }
  async clickAuditLogs(){
    await this.page.goto('/tracker/audit-logs');
  }
  async clickSystemSettings(){
    await this.page.goto('/tracker/system-settings');
  }
  async clickIntegrationSettings(){
    await this.page.goto('/tracker/integration-settings');
  }

}

