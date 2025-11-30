import { Page, Locator } from '@playwright/test';

export class AdminPage {
  readonly page: Page;
  readonly adminMenu: Locator;
  readonly userManagementDropdown: Locator;
  readonly usersOption: Locator;
  readonly addButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly usernameSearchInput: Locator;
  readonly userRoleDropdown: Locator;
  readonly statusDropdown: Locator;
  readonly userTable: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.adminMenu = page.locator('text=Admin').first();
    this.userManagementDropdown = page.locator('text=User Management').first();
    this.usersOption = page.locator('text=Users').first();
    this.addButton = page.locator('button:has-text("Add")');
    this.searchButton = page.locator('button:has-text("Search")');
    this.resetButton = page.locator('button:has-text("Reset")');
    this.usernameSearchInput = page.locator('input[placeholder*="Username"]').first();
    this.userRoleDropdown = page.locator('.oxd-select-text-input').first();
    this.statusDropdown = page.locator('.oxd-select-text-input').nth(1);
    this.userTable = page.locator('.oxd-table-body');
    this.successMessage = page.locator('.oxd-text--toast-message');
  }

  async navigateToAdminModule() {
    await this.adminMenu.click();
    await this.page.waitForLoadState('networkidle');
  }

  async navigateToUsers() {
    await this.userManagementDropdown.waitFor({ state: 'visible' });
    await this.userManagementDropdown.click();
    await this.page.waitForTimeout(500);
    await this.usersOption.waitFor({ state: 'visible' });
    await this.usersOption.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickAddButton() {
    await this.addButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchByUsername(username: string) {
    await this.usernameSearchInput.fill(username);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchByUserRole(role: string) {
    await this.userRoleDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.locator(`text=${role}`).click();
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchByStatus(status: string) {
    await this.statusDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.locator(`text=${status}`).click();
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async isUserInTable(username: string): Promise<boolean> {
    const userRow = this.userTable.locator(`text=${username}`).first();
    return await userRow.isVisible().catch(() => false);
  }

  async getUserRowCount(): Promise<number> {
    const rows = await this.userTable.locator('.oxd-table-row').count();
    return rows;
  }
}

