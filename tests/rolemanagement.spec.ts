import { test } from '../fixtures/test.fixtures';

test('Verify Role Management Page', async ({ roleManagementPage }) => {

  await roleManagementPage.goto();   
  await roleManagementPage.verifyRoleManagement();

});