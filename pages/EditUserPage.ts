import { Page, Locator } from '@playwright/test';

export class EditUserPage {
  readonly page: Page;
  readonly userRoleDropdown: Locator;
  readonly usernameInput: Locator;
  readonly statusDropdown: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userRoleDropdown = page.locator('.oxd-select-text-input').first();
    this.usernameInput = page.locator('input[placeholder*="Username"]').first();
    this.statusDropdown = page.locator('.oxd-select-text-input').nth(1);
    this.passwordInput = page.locator('input[type="password"]').first();
    this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);
    this.saveButton = page.locator('button[type="submit"]');
    this.cancelButton = page.locator('button:has-text("Cancel")');
    this.successMessage = page.locator('.oxd-text--toast-message');
  }

  async selectUserRole(role: string) {
    await this.userRoleDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.locator(`text=${role}`).click();
  }

  async updateUsername(username: string) {
    await this.usernameInput.clear();
    await this.usernameInput.fill(username);
  }

  async selectStatus(status: string) {
    await this.statusDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.locator(`text=${status}`).click();
  }

  async updatePassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async updateConfirmPassword(password: string) {
    await this.confirmPasswordInput.fill(password);
  }

  async clickSave() {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getUsernameValue(): Promise<string> {
    return await this.usernameInput.inputValue();
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.successMessage.isVisible().catch(() => false);
  }

  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }
}

