import { Page, Locator, expect } from '@playwright/test';
import { TestContext } from '../util/context';

export class LoginPage {
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;

    constructor(private page: Page, private testContext: TestContext) {
        this.testContext = testContext;
        this.usernameInput = page.getByPlaceholder('UserName');
        this.passwordInput = page.getByPlaceholder('PassWord');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async navigateToUrl() {
        await this.page.goto('https://demoqa.com/login');
    }

    async fillLoginForm(username: string, password: string) {
        await expect(this.usernameInput).toBeVisible();
        await this.usernameInput.fill(username);
        await expect(this.passwordInput).toBeVisible();
        await this.passwordInput.fill(password);
    }

    async submitLogin() {
        await expect(this.loginButton).toBeVisible();
        await this.loginButton.click();

        const loginResponsePromise = this.page.waitForResponse(response => 
        response.url().includes('/Account/v1/Login') && response.status() === 200);

        const response = await loginResponsePromise;
        const responseBody = await response.json();
        
        this.testContext.token = responseBody.token;
        this.testContext.userId = responseBody.userId;
        
        console.log('Received Token:', this.testContext.token);
    }

    

    
}