
import { test } from '../../fixtures/test.fixtures';

test('Verify Devices Page', async ({ nav, devicesPage }) => {
  //await nav.clickDevices();
  await devicesPage.goto();
  await devicesPage.verifyDevices();
});

