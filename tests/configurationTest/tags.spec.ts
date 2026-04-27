

import { test } from '../../fixtures/test.fixtures';

test('Verify Tags Page', async ({ nav, tagsPage }) => {
  //await nav.clickTags();
  await tagsPage.goto();
  await tagsPage.verifyTags();
});

