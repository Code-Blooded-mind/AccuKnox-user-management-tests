# Testing Guide

This guide will help you test the project before pushing to GitHub.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Install Playwright Browsers

```bash
npx playwright install
```

This will download the required browser binaries (Chromium, Firefox, WebKit).

## Step 3: Test the Python Scripts

### System Health Monitor

```bash
cd scripts
pip install -r requirements.txt
python system_health_monitor.py
```

Expected output: System health metrics and status report.

### Log File Analyzer

For testing, you can create a sample log file or use an existing Apache/Nginx log:

```bash
python log_file_analyzer.py <path_to_log_file>
```

Or create a test log file:
```bash
echo '192.168.1.1 - - [25/Dec/2023:10:00:00 +0000] "GET /index.html HTTP/1.1" 200 1234' > test.log
echo '192.168.1.2 - - [25/Dec/2023:10:01:00 +0000] "GET /page.html HTTP/1.1" 404 567' >> test.log
python log_file_analyzer.py test.log
```

## Step 4: Run Playwright Tests

### Quick Test (Headless)
```bash
npm test
```

### Visual Test (Headed Mode)
```bash
npm run test:headed
```

### Interactive UI Mode (Recommended for first run)
```bash
npm run test:ui
```

This opens Playwright's UI mode where you can:
- See all tests
- Run individual tests
- Watch tests execute
- Debug issues

### Run a Single Test
```bash
npx playwright test tests/user-management.spec.ts -g "Navigate to Admin Module"
```

## Step 5: View Test Results

After running tests, view the HTML report:
```bash
npm run test:report
```

## Common Issues and Solutions

### Issue: Tests fail with timeout errors
**Solution**: The OrangeHRM demo site might be slow. Increase timeouts in `playwright.config.ts`:
- Increase `actionTimeout` to 15000
- Increase `navigationTimeout` to 45000

### Issue: Element not found errors
**Solution**: The application UI might have changed. Use Playwright's codegen to update selectors:
```bash
npx playwright codegen https://opensource-demo.orangehrmlive.com
```

### Issue: Employee name autocomplete not working
**Solution**: The test uses 'O' as a search term. If this doesn't work, try a different letter or full employee name.

## Verification Checklist

Before pushing to GitHub, verify:

- [ ] All dependencies installed successfully
- [ ] Playwright browsers installed
- [ ] At least one test passes (e.g., "Navigate to Admin Module")
- [ ] Python scripts run without errors
- [ ] README.md is complete and accurate
- [ ] All files are in the correct directories
- [ ] .gitignore is properly configured

## Next Steps After Testing

Once testing is complete:

1. Initialize git repository (if not done):
   ```bash
   git init
   ```

2. Add all files:
   ```bash
   git add .
   ```

3. Commit:
   ```bash
   git commit -m "Initial commit: OrangeHRM User Management E2E tests and utility scripts"
   ```

4. Create GitHub repository named: `AccuKnox-user-management-tests`

5. Add remote and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/AccuKnox-user-management-tests.git
   git branch -M main
   git push -u origin main
   ```

