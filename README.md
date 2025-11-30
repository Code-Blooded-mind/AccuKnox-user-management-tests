# AccuKnox User Management Tests

This repository contains end-to-end test automation for OrangeHRM User Management module using Playwright with TypeScript.

## Project Overview

This project automates the following test scenarios for OrangeHRM User Management:
- Navigating to Admin module
- Adding new users
- Searching users by various criteria
- Editing user details
- Validating updated user details
- Deleting users and validating deletion

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Git

## Playwright Version

This project uses **Playwright version 1.40.0**

## Setup Instructions

1. Clone the repository:
```bash
git clone <repository-url>
cd AccuKnox-user-management-tests
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### View test report:
```bash
npm run test:report
```

## Test Application Details

- **Application URL**: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- **Username**: Admin
- **Password**: admin123

## Project Structure

```
AccuKnox-user-management-tests/
├── pages/                  # Page Object Model classes
│   ├── LoginPage.ts
│   ├── AdminPage.ts
│   ├── AddUserPage.ts
│   ├── EditUserPage.ts
│   └── UsersListPage.ts
├── tests/                  # Test files
│   └── user-management.spec.ts
├── manual-test-cases/     # Manual test cases documentation
│   └── OrangeHRM_User_Management_Test_Cases.csv
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project dependencies
└── README.md              # This file
```

## Test Scenarios Covered

1. Navigate to Admin Module
2. Add New User with Valid Data
3. Add New User with Invalid Password Mismatch
4. Search User by Username
5. Search User by User Role
6. Search User by Status
7. Edit User - Update Username
8. Edit User - Update User Role
9. Edit User - Update Status
10. Edit User - Update Password
11. Validate Updated User Details
12. Delete User and Validate Deletion

## Page Object Model

The project follows the Page Object Model (POM) design pattern for better maintainability:
- Each page has its own class with locators and methods
- Test files use these page objects to interact with the application
- Selectors use data attributes and visible text where possible

## Notes

- Tests use dynamic usernames with timestamps to avoid conflicts
- All tests include proper waits for element visibility and stability
- Screenshots and videos are captured on test failures
- Test reports are generated in HTML format

## Issues Found During Testing

During the automation testing, the following observations were made:

1. **Employee Name Autocomplete**: The employee name field requires typing and selecting from a dropdown, which can sometimes be flaky if the dropdown doesn't appear immediately.

2. **Dynamic Selectors**: Some elements use dynamic class names that may change, requiring careful selector strategy.

3. **Timing Issues**: The application sometimes requires additional wait times after certain actions like saving or deleting users.

4. **Delete Confirmation**: The delete confirmation dialog appears but may need explicit waits to ensure it's fully loaded before interaction.

