import { test } from '../fixtures/test.fixtures';

test('Verify System Settings Page', async ({ systemSettingsPage }) => {

  await systemSettingsPage.goto();   
  await systemSettingsPage.verifySystemSettings();

});