import { Page, Locator, expect } from '@playwright/test';
import { TestContext } from '../util/context';

export class BookStorePage {
    private searchInput: Locator;
    private bookTable: Locator;
    private bookRows: Locator;
    private bookTitle: Locator;
    private loginButton: Locator;


    constructor(private page: Page, private testContext: TestContext) {
        this.searchInput = page.getByPlaceholder('Type to search');
        this.bookTable = page.locator('table');
        this.bookRows = this.bookTable.locator('tr');
        this.bookTitle = this.bookRows.locator('td a');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async navigateToUrl() {
        await this.page.goto('https://demoqa.com/books');
    }

    async navigateToLoginPage() {
        await expect(this.loginButton).toBeVisible();
        await this.loginButton.click();
    }

    async searchBook(bookName: string) {
        await expect(this.searchInput).toBeVisible();
        await this.searchInput.fill(bookName);
        await this.bookTable.waitFor({ state: 'visible' });
    }

    async getVisibleBookTitles(): Promise<string[]> {
    return await this.bookTitle.allInnerTexts();
}
}