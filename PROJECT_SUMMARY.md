# Project Summary

## Problem Statement 1 - OrangeHRM User Management E2E

### Manual Test Cases
- **Location**: `manual-test-cases/OrangeHRM_User_Management_Test_Cases.csv`
- **Total Test Cases**: 13 comprehensive test scenarios
- **Coverage**: Navigation, Add User, Search, Edit, Validate, Delete operations
- **Format**: CSV file that can be opened in Excel or Google Sheets

### Automation Implementation
- **Framework**: Playwright with TypeScript
- **Design Pattern**: Page Object Model (POM)
- **Test File**: `tests/user-management.spec.ts`
- **Page Objects**: 
  - `LoginPage.ts` - Handles login functionality
  - `AdminPage.ts` - Handles Admin module navigation and search
  - `AddUserPage.ts` - Handles user creation
  - `EditUserPage.ts` - Handles user editing
  - `UsersListPage.ts` - Handles user list operations and deletion

### Test Scenarios Automated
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

### Key Features
- Dynamic username generation to avoid conflicts
- Reliable waits for element visibility
- Screenshot and video capture on failures
- HTML test reports
- Configurable timeouts

## Problem Statement 2 - Scripting

### Script 1: System Health Monitoring
- **File**: `scripts/system_health_monitor.py`
- **Functionality**:
  - Monitors CPU usage (threshold: 80%)
  - Monitors memory usage (threshold: 80%)
  - Monitors disk space (threshold: 80%)
  - Lists top 5 processes by CPU usage
  - Logs alerts to `system_health.log`
  - Provides console output with detailed metrics

### Script 2: Log File Analyzer
- **File**: `scripts/log_file_analyzer.py`
- **Functionality**:
  - Analyzes web server logs (Apache/Nginx compatible)
  - Counts 404 errors
  - Identifies most requested pages (Top 10)
  - Identifies IP addresses with most requests (Top 10)
  - Provides HTTP status code distribution
  - Generates comprehensive summary report

## Project Structure

```
AccuKnox-user-management-tests/
├── manual-test-cases/
│   └── OrangeHRM_User_Management_Test_Cases.csv
├── pages/
│   ├── LoginPage.ts
│   ├── AdminPage.ts
│   ├── AddUserPage.ts
│   ├── EditUserPage.ts
│   └── UsersListPage.ts
├── tests/
│   └── user-management.spec.ts
├── scripts/
│   ├── system_health_monitor.py
│   ├── log_file_analyzer.py
│   ├── requirements.txt
│   └── README.md
├── playwright.config.ts
├── tsconfig.json
├── package.json
├── README.md
├── TESTING_GUIDE.md
└── .gitignore
```

## Setup and Execution

### Prerequisites
- Node.js (v18+)
- Python 3.x
- npm or yarn

### Quick Start
1. Install Node dependencies: `npm install`
2. Install Playwright browsers: `npx playwright install`
3. Install Python dependencies: `pip install -r scripts/requirements.txt`

### Running Tests
- All tests: `npm test`
- Headed mode: `npm run test:headed`
- UI mode: `npm run test:ui`

### Running Scripts
- System Health Monitor: `python scripts/system_health_monitor.py`
- Log File Analyzer: `python scripts/log_file_analyzer.py <log_file_path>`

## Documentation
- **README.md**: Main project documentation with setup and execution instructions
- **TESTING_GUIDE.md**: Detailed testing guide with troubleshooting
- **scripts/README.md**: Documentation for utility scripts

## Playwright Version
**Version**: 1.40.0

## Notes
- All code follows clean coding practices with no inline comments
- Selectors use data attributes and visible text where possible
- Tests include proper error handling and wait strategies
- Scripts include comprehensive error handling and user-friendly output

