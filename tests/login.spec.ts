import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test.use({ storageState: undefined });

test('Valid Login', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.gotoLogin();

  await loginPage.login('admin', 'Abc@123');

  await expect(
    page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();

});