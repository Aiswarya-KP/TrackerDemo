import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test('login and save session', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLogin();
  await loginPage.login('admin', 'Abc@123');

  // wait for dashboard (exact match to avoid strict error)
  await page.getByRole('heading', { name: 'Dashboard', exact: true }).waitFor();

  await page.context().storageState({ path: 'storageState.json' });
});








// import { test } from '@playwright/test';
// import { LoginPage } from '../Pages/LoginPage';

// test('login and save session', async ({ page }) => {

//   const loginPage = new LoginPage(page);

//   await page.goto('/login');
//   await loginPage.login('admin', 'Abc@123');

//   // WAIT until dashboard URL loads
//   await page.waitForURL('**/dashboard');

//   // WAIT until sidebar is visible (IMPORTANT)
//   await page.getByRole('heading', { name: 'Dashboard', exact: true }).waitFor();

//   // THEN save session
//   await page.context().storageState({ path: 'storageState.json' });

// });