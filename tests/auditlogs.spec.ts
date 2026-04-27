import { test } from '../fixtures/test.fixtures';

test('Verify Audit Logs Page', async ({ auditLogsPage }) => {

  await auditLogsPage.goto();   
  await auditLogsPage.verifyAuditLogs();

});
