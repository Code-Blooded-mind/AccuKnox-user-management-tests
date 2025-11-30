import { Page, Locator } from '@playwright/test';

export class UsersListPage {
  readonly page: Page;
  readonly userTable: Locator;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly confirmDeleteButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userTable = page.locator('.oxd-table-body');
    this.editButton = page.locator('.oxd-icon-button[data-v-7ce2e691]').first();
    this.deleteButton = page.locator('.oxd-icon-button[data-v-7ce2e691]').nth(1);
    this.confirmDeleteButton = page.locator('button:has-text("Yes, Delete")');
    this.successMessage = page.locator('.oxd-text--toast-message');
  }

  async clickEditForUser(username: string) {
    await this.page.waitForSelector('.oxd-table-body', { state: 'visible' });
    const userRow = this.userTable.locator('.oxd-table-row').filter({ hasText: username });
    await userRow.locator('button').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickDeleteForUser(username: string) {
    await this.page.waitForSelector('.oxd-table-body', { state: 'visible' });
    const userRow = this.userTable.locator('.oxd-table-row').filter({ hasText: username });
    await userRow.locator('button').nth(1).click();
    await this.page.waitForTimeout(1000);
  }

  async confirmDelete() {
    await this.confirmDeleteButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async isUserVisible(username: string): Promise<boolean> {
    const userRow = this.userTable.locator(`text=${username}`).first();
    return await userRow.isVisible().catch(() => false);
  }

  async getUserCount(): Promise<number> {
    const rows = await this.userTable.locator('.oxd-table-row').count();
    return rows;
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.successMessage.isVisible().catch(() => false);
  }

  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }
}

