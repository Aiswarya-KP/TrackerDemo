
import { test } from '../../fixtures/test.fixtures';

test('Verify Device Categories Page', async ({ deviceCategoriesPage }) => {

  await deviceCategoriesPage.goto();
  await deviceCategoriesPage.verifyDeviceCategories();

});