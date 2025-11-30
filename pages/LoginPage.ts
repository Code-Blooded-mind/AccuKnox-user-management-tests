import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.oxd-alert-content-text');
  }

  async goto() {
    const baseUrl = 'https://opensource-demo.orangehrmlive.com';
    const primaryLoginUrl = `${baseUrl}/web/index.php/auth/login`;
    
    try {
      const response = await this.page.goto(primaryLoginUrl, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      });

      if (response && response.status() === 200) {
        await this.page.waitForTimeout(2000);
        
        const usernameInput = this.page.locator('input[name="username"]');
        const isVisible = await usernameInput.isVisible({ timeout: 15000 }).catch(() => false);
        
        if (isVisible) {
          await usernameInput.waitFor({ state: 'visible', timeout: 15000 });
          return;
        }
      }
    } catch (error) {
    }

    const fallbackUrls = [
      `${baseUrl}/web/index.php/dashboard/index`,
      `${baseUrl}/web/index.php`,
      `${baseUrl}/`
    ];

    for (const url of fallbackUrls) {
      try {
        const response = await this.page.goto(url, {
          waitUntil: 'domcontentloaded',
          timeout: 60000
        });

        if (response && (response.status() === 404 || response.status() >= 500)) {
          continue;
        }

        await this.page.waitForTimeout(3000);
        
        const currentUrl = this.page.url();
        const pageContent = await this.page.content().catch(() => '');
        const pageTitle = await this.page.title().catch(() => '');
        
        if (pageContent.includes('Red Hat Enterprise Linux Test Page') || 
            pageContent.includes('This page is used to test') ||
            pageContent.includes('Apache HTTP Server Test Page') ||
            pageTitle.includes('404') ||
            pageTitle.includes('Not Found')) {
          continue;
        }

        if (currentUrl.includes('/auth/login') || currentUrl.includes('/login')) {
          const usernameInput = this.page.locator('input[name="username"]');
          const isVisible = await usernameInput.isVisible({ timeout: 10000 }).catch(() => false);
          
          if (isVisible) {
            await usernameInput.waitFor({ state: 'visible', timeout: 10000 });
            return;
          }
        }

        const usernameInput = this.page.locator('input[name="username"]');
        const isVisible = await usernameInput.isVisible({ timeout: 5000 }).catch(() => false);
        
        if (isVisible) {
          await usernameInput.waitFor({ state: 'visible', timeout: 10000 });
          return;
        }
      } catch (error) {
        continue;
      }
    }

    const currentUrl = this.page.url();
    const pageTitle = await this.page.title().catch(() => 'Unknown');
    const pageContent = await this.page.content().catch(() => '');
    const hasOrangeHRM = pageContent.toLowerCase().includes('orangehrm');
    
    console.error(`\n=== OrangeHRM Site Access Error ===`);
    console.error(`Current URL: ${currentUrl}`);
    console.error(`Page Title: ${pageTitle}`);
    console.error(`Contains OrangeHRM: ${hasOrangeHRM}`);
    console.error(`Primary URL tried: ${primaryLoginUrl}`);
    console.error(`Fallback URLs tried: ${fallbackUrls.join(', ')}`);
    
    throw new Error(
      `The OrangeHRM demo site appears to be unavailable or the URL structure has changed.\n\n` +
      `Please verify:\n` +
      `1. The site is accessible: ${baseUrl}\n` +
      `2. The login page URL: ${primaryLoginUrl}\n` +
      `3. Your network connection\n\n` +
      `If the site is down, tests cannot proceed. ` +
      `Consider using a local OrangeHRM installation or wait for the demo site to be restored.`
    );
  }

  async login(username: string, password: string) {
    await this.usernameInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.usernameInput.fill(username);
    await this.passwordInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.passwordInput.fill(password);
    await this.loginButton.waitFor({ state: 'visible', timeout: 30000 });
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async isLoggedIn(): Promise<boolean> {
    const url = this.page.url();
    return !url.includes('/auth/login');
  }
}

