import { Page, expect } from '@playwright/test';

export class TagsPage {
  constructor(private page: Page) {}

  async goto() {
  await this.page.goto('/tracker/tags-management');
}
  async verifyTags() {
    await expect(this.page).toHaveURL(/tags-management/);

    await expect(
      this.page.getByRole('heading', { name: 'Tags', exact: true })
    ).toBeVisible();

    await expect(this.page.locator('table')).toBeVisible();
  }
}
