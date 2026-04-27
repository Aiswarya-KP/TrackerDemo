
import { test as base, expect, Page } from '@playwright/test';
import { SideNav } from '../global/side_nav';
import { DashboardPage } from '../Pages/DashboardPage';
import { AssetTrackingPage } from '../Pages/AssetTrackingPage';
import { BranchesPage } from '../Pages/ConfigurationPage/BranchesPage';
import { DevicesPage } from '../Pages/ConfigurationPage/DevicesPage';
import { TagsPage } from '../Pages/ConfigurationPage/TagsPage';
import { LocationsPage } from '../Pages/ConfigurationPage/LocationsPage';
import { DeviceCategoriesPage } from '../Pages/ConfigurationPage/DeviceCategoriesPage';
import { UserManagementPage } from '../Pages/UserManagementPage';
import { AuditLogsPage } from '../Pages/AuditLogsPage';
import { RoleManagementPage } from '../Pages/RoleManagementPage';
import { SystemSettingsPage } from '../Pages/SystemSettingsPage';
import { IntegrationSettingsPage } from '../Pages/IntegrationSettingsPage';


// define fixtures
type MyFixtures = {
  nav: SideNav;
  dashboardPage: DashboardPage;
  assetTrackingPage: AssetTrackingPage;
  branchesPage: BranchesPage;
  devicesPage: DevicesPage;
  tagsPage: TagsPage;
  locationsPage: LocationsPage;
  deviceCategoriesPage: DeviceCategoriesPage;
  userManagementPage: UserManagementPage;
  auditLogsPage: AuditLogsPage;
  roleManagementPage: RoleManagementPage;
  systemSettingsPage: SystemSettingsPage;
  integrationSettingsPage: IntegrationSettingsPage;
};

export const test = base.extend<MyFixtures>({

  nav: async ({ page }, use) => {
    await use(new SideNav(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  assetTrackingPage: async ({ page }, use) => {
    await use(new AssetTrackingPage(page));
  },

  branchesPage: async ({ page }, use) => {
    await use(new BranchesPage(page));
  },

  devicesPage: async ({ page }, use) => {
    await use(new DevicesPage(page));
  },

  tagsPage: async ({ page }, use) => {
    await use(new TagsPage(page));
  },

  locationsPage: async ({ page }, use) => {
   await use(new LocationsPage(page));
  },

   deviceCategoriesPage: async ({ page }, use) => {
    await use(new DeviceCategoriesPage(page));
  },

  userManagementPage: async ({ page }, use) => {
    await use(new UserManagementPage(page));
  },

  auditLogsPage: async ({ page }, use) => {
    await use(new AuditLogsPage(page));
  },

  roleManagementPage: async ({ page }: { page: Page }, use) => {
    await use(new RoleManagementPage(page));
  },

  systemSettingsPage: async ({ page }, use) => {
    await use(new SystemSettingsPage(page));
  },

  integrationSettingsPage: async ({ page }, use) => {
    await use(new IntegrationSettingsPage(page));
  }
});

export { expect };



// export { expect } from '@playwright/test';

// import { test as base } from '@playwright/test';
// import { LoginPage } from '../Pages/LoginPage';

// export const test = base.extend({

//   // page: async ({ page }, use) => {

//   //   const loginPage = new LoginPage(page);

//   //   //await loginPage.gotoLogin();
//   //   await loginPage.login('admin', 'Abc@123');

//   //   await use(page);
//   // }

// });

