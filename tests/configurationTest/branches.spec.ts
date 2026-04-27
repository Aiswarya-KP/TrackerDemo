
import { test } from '../../fixtures/test.fixtures';

test('Verify Branches Page', async ({ nav, branchesPage }) => {
  //await nav.clickBranches();
  await branchesPage.goto();
  await branchesPage.verifyBranches();
});

test('Search branches', async ({ branchesPage }) => {
  await branchesPage.goto();
  await branchesPage.searchDevice('Terveys Branch Thejaswini');
  await branchesPage.verifySearchResult('Terveys Branch Thejaswini');
});

test('Add Branch', async ({ branchesPage }) => {
  await branchesPage.goto();
  await branchesPage.addBranch('New Branch', '100', undefined);
  await branchesPage.closeModal();
});
