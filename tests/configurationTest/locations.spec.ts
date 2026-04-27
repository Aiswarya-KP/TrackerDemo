
import { test } from '../../fixtures/test.fixtures';

test('Verify Locations Page', async ({ nav, locationsPage }) => {
  //await nav.clickBranches();
  await locationsPage.goto();
  await locationsPage.verifyLocations();
});
