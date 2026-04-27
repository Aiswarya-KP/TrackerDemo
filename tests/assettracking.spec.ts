
import { test,expect } from '../fixtures/test.fixtures';

test('Verify Asset Tracking Page', async ({ nav, assetTrackingPage }) => {
  await assetTrackingPage.goto(); 
  //await nav.clickAssetTracking();
  await assetTrackingPage.verifyAssetTracking();
});

//verify search
test('Search Device in Asset Tracking', async ({ assetTrackingPage }) => {
  await assetTrackingPage.goto();
  await assetTrackingPage.searchDevice('Aplio Air 2');
  await assetTrackingPage.verifySearchResult('Aplio Air 2');
});

//verify Column Toggle Test
// test('Toggle Column Visibility', async ({ assetTrackingPage, page }) => {
//   await assetTrackingPage.goto();
//   await assetTrackingPage.toggleColumn('Tag ID');
//   await expect(page.locator('table')).toBeVisible();
// });
test('Show only Tag ID and Branch Name', async ({ assetTrackingPage, page }) => {
  await assetTrackingPage.goto();
  await assetTrackingPage.setColumns(['Tag ID', 'Branch Name']);
  await expect(page.locator('thead')).toContainText('Tag ID');
  await expect(page.locator('thead')).toContainText('Branch Name');
  await expect(page.locator('thead')).not.toContainText('Location Address');
});

//verify toggle uncheck
test('Hide Tag ID and Branch Name', async ({ assetTrackingPage, page }) => {
  await assetTrackingPage.goto();
  await assetTrackingPage.uncheckColumns(['Tag ID', 'Branch Name']);
  await expect(page.locator('thead')).not.toContainText('Tag ID');  // Verify hidden
  await expect(page.locator('thead')).not.toContainText('Branch Name');
  await expect(page.locator('thead')).toContainText('Battery Level'); // Verify others still visible
});

//verify Branch Filter Test
 test('Filter by Branch', async ({ assetTrackingPage, page }) => {
  await assetTrackingPage.goto();
  await assetTrackingPage.filterByBranch('Canon Japan');
  await expect(page.locator('table')).toContainText('Canon Japan');
});

//verify Status Filter Test
test('Filter by Status', async ({ assetTrackingPage, page }) => {
  await assetTrackingPage.goto();
  await assetTrackingPage.filterByStatus('Active');
  await expect(page.locator('table')).toContainText('Active');
});