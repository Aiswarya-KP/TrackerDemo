

import { test,expect } from '../fixtures/test.fixtures';

test('Verify User Management Page', async ({ nav, userManagementPage }) => {
  await userManagementPage.goto(); 
  await userManagementPage.verifyUserManagement();
});