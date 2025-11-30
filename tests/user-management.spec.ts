import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AdminPage } from '../pages/AdminPage';
import { AddUserPage } from '../pages/AddUserPage';
import { EditUserPage } from '../pages/EditUserPage';
import { UsersListPage } from '../pages/UsersListPage';

const USERNAME = 'Admin';
const PASSWORD = 'admin123';
const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

test.describe('OrangeHRM User Management E2E Tests', () => {
  let loginPage: LoginPage;
  let adminPage: AdminPage;
  let addUserPage: AddUserPage;
  let editUserPage: EditUserPage;
  let usersListPage: UsersListPage;
  let testUsername: string;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    adminPage = new AdminPage(page);
    addUserPage = new AddUserPage(page);
    editUserPage = new EditUserPage(page);
    usersListPage = new UsersListPage(page);
    testUsername = `testuser_${Date.now()}`;

    await loginPage.goto();
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL(/.*dashboard.*/);
  });

  test('Navigate to Admin Module', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await expect(page).toHaveURL(/.*admin.*/);
    await expect(adminPage.userManagementDropdown).toBeVisible();
  });

  test('Add New User with Valid Data', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();

    const isSuccess = await addUserPage.isSuccessMessageVisible();
    expect(isSuccess).toBe(true);
  });

  test('Add New User with Invalid Password Mismatch', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    await addUserPage.selectUserRole('Admin');
    await addUserPage.enterEmployeeName('O');
    await addUserPage.enterUsername(`testuser_invalid_${Date.now()}`);
    await addUserPage.selectStatus('Enabled');
    await addUserPage.enterPassword('Test@123');
    await addUserPage.enterConfirmPassword('Test@456');
    await addUserPage.clickSave();

    const errorVisible = await addUserPage.errorMessage.isVisible().catch(() => false);
    expect(errorVisible).toBe(true);
  });

  test('Search User by Username', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(testUsername);

    const isUserFound = await adminPage.isUserInTable(testUsername);
    expect(isUserFound).toBe(true);
  });

  test('Search User by User Role', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.searchByUserRole('Admin');

    const rowCount = await adminPage.getUserRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('Search User by Status', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.searchByStatus('Enabled');

    const rowCount = await adminPage.getUserRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('Edit User - Update Username', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(testUsername);
    await usersListPage.clickEditForUser(testUsername);

    const updatedUsername = `${testUsername}_updated`;
    await editUserPage.updateUsername(updatedUsername);
    await editUserPage.clickSave();

    const isSuccess = await editUserPage.isSuccessMessageVisible();
    expect(isSuccess).toBe(true);

    testUsername = updatedUsername;
  });

  test('Edit User - Update User Role', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(testUsername);
    await usersListPage.clickEditForUser(testUsername);

    await editUserPage.selectUserRole('ESS');
    await editUserPage.clickSave();

    const isSuccess = await editUserPage.isSuccessMessageVisible();
    expect(isSuccess).toBe(true);
  });

  test('Edit User - Update Status', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(testUsername);
    await usersListPage.clickEditForUser(testUsername);

    await editUserPage.selectStatus('Disabled');
    await editUserPage.clickSave();

    const isSuccess = await editUserPage.isSuccessMessageVisible();
    expect(isSuccess).toBe(true);
  });

  test('Edit User - Update Password', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(testUsername);
    await usersListPage.clickEditForUser(testUsername);

    await editUserPage.updatePassword('NewTest@123');
    await editUserPage.updateConfirmPassword('NewTest@123');
    await editUserPage.clickSave();

    const isSuccess = await editUserPage.isSuccessMessageVisible();
    expect(isSuccess).toBe(true);
  });

  test('Validate Updated User Details', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(testUsername);
    await usersListPage.clickEditForUser(testUsername);

    const updatedUsername = `${testUsername}_validated`;
    await editUserPage.updateUsername(updatedUsername);
    await editUserPage.selectUserRole('ESS');
    await editUserPage.selectStatus('Disabled');
    await editUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(updatedUsername);
    await usersListPage.clickEditForUser(updatedUsername);

    const savedUsername = await editUserPage.getUsernameValue();
    expect(savedUsername).toBe(updatedUsername);

    testUsername = updatedUsername;
  });

  test('Delete User and Validate Deletion', async ({ page }) => {
    await adminPage.navigateToAdminModule();
    await adminPage.navigateToUsers();
    await adminPage.clickAddButton();

    const userData = {
      userRole: 'Admin',
      employeeName: 'O',
      username: testUsername,
      status: 'Enabled',
      password: 'Test@123',
      confirmPassword: 'Test@123'
    };

    await addUserPage.fillUserForm(userData);
    await addUserPage.clickSave();
    await page.waitForTimeout(2000);

    await adminPage.navigateToUsers();
    await adminPage.searchByUsername(testUsername);
    await usersListPage.clickDeleteForUser(testUsername);
    await usersListPage.confirmDelete();

    const isSuccess = await usersListPage.isSuccessMessageVisible();
    expect(isSuccess).toBe(true);

    await adminPage.searchByUsername(testUsername);
    await page.waitForTimeout(1000);

    const isUserFound = await adminPage.isUserInTable(testUsername);
    expect(isUserFound).toBe(false);
  });
});

