import { Page, expect } from '@playwright/test';

export class AuditLogsPage {

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/tracker/audit-logs');
  }

  async verifyAuditLogs() {
    await expect(this.page).toHaveURL(/audit-logs/);

    await expect(
      this.page.getByRole('heading', { name: 'Audit Logs', exact: true })
    ).toBeVisible();
  }
}