

import { test } from '../fixtures/test.fixtures';

test('Verify Dashboard Page', async ({ dashboardPage }) => {

  await dashboardPage.goto();   
  await dashboardPage.verifyDashboard();

});


