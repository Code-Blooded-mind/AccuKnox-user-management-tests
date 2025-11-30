import { Page, Locator } from '@playwright/test';

export class AddUserPage {
  readonly page: Page;
  readonly userRoleDropdown: Locator;
  readonly employeeNameInput: Locator;
  readonly usernameInput: Locator;
  readonly statusDropdown: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userRoleDropdown = page.locator('.oxd-select-text-input').first();
    this.employeeNameInput = page.locator('input[placeholder*="Type for hints"]');
    this.usernameInput = page.locator('input[placeholder*="Username"]').first();
    this.statusDropdown = page.locator('.oxd-select-text-input').nth(1);
    this.passwordInput = page.locator('input[type="password"]').first();
    this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);
    this.saveButton = page.locator('button[type="submit"]');
    this.cancelButton = page.locator('button:has-text("Cancel")');
    this.errorMessage = page.locator('.oxd-input-field-error-message');
    this.successMessage = page.locator('.oxd-text--toast-message');
  }

  async selectUserRole(role: string) {
    await this.userRoleDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.locator(`text=${role}`).click();
  }

  async enterEmployeeName(employeeName: string) {
    await this.employeeNameInput.fill(employeeName);
    await this.page.waitForTimeout(1500);
    await this.page.waitForSelector('.oxd-autocomplete-option', { state: 'visible', timeout: 5000 }).catch(() => null);
    const firstOption = this.page.locator('.oxd-autocomplete-option').first();
    if (await firstOption.isVisible().catch(() => false)) {
      await firstOption.click();
    }
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async selectStatus(status: string) {
    await this.statusDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.locator(`text=${status}`).click();
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async enterConfirmPassword(password: string) {
    await this.confirmPasswordInput.fill(password);
  }

  async clickSave() {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async fillUserForm(userData: {
    userRole: string;
    employeeName: string;
    username: string;
    status: string;
    password: string;
    confirmPassword: string;
  }) {
    await this.selectUserRole(userData.userRole);
    await this.enterEmployeeName(userData.employeeName);
    await this.enterUsername(userData.username);
    await this.selectStatus(userData.status);
    await this.enterPassword(userData.password);
    await this.enterConfirmPassword(userData.confirmPassword);
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.successMessage.isVisible().catch(() => false);
  }

  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }
}

