import { test } from '../fixtures/test.fixtures';

test('Verify Integration Settings Page', async ({ integrationSettingsPage }) => {

  await integrationSettingsPage.goto();   
  await integrationSettingsPage.verifyIntegrationSettings();

});