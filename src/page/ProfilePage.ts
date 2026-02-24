import { Page, Locator, expect } from '@playwright/test';
import { TestContext } from '../util/context';
import { credentials } from '../util/test-data/auth.data';

export class ProfilePage {
    private logOutButton: Locator;
    private userNameDisplay: Locator;
    private searchBox: Locator;
    private bookTable: Locator;
    private bookTitle: Locator;
    private bookRows: Locator;

    constructor(private page: Page, private testContext: TestContext) {
        this.logOutButton = page.getByRole('button', { name: 'Logout' });
        this.searchBox = page.getByPlaceholder('Type to search');
        this.userNameDisplay = page.locator('#userName-value');
        this.bookTable = page.locator('table');
        this.bookRows = this.bookTable.locator('tr');
        this.bookTitle = this.bookRows.locator('td a');
        this.testContext = testContext;
    }

    async navigateToProfilePage() {
        await this.page.goto('/profile');
    }

    async getLoggedInUserName() {
        return await this.userNameDisplay.textContent();
    }

    async searchBook(bookName: string) {
        await expect(this.searchBox).toBeVisible();
        await this.searchBox.fill(bookName);
        await this.searchBox.waitFor({ state: 'visible' });
    }

    async waitBooksToBeVisible() {
        await this.bookTitle.first().waitFor({ state: 'visible' });
    }

    async getVisibleBookTitles(): Promise<string[]> {
    return await this.bookTitle.allInnerTexts();
    }

    async deleteBookByTitle(bookTitle: string) {
        const bookRow = this.bookRows.getByRole('row').filter({ hasText: bookTitle });
        const deleteButton = this.page.getByTitle('Delete');
        await expect(deleteButton).toBeVisible();
        await deleteButton.click();
    }

    async clickOkOnDeleteConfirmation() {
        const modal = this.page.locator('.modal-content');
        const confirmButton = modal.getByRole('button', { name: 'OK' });
        await expect(confirmButton).toBeVisible();
        await confirmButton.click();
    }

    async clickOkOnAlert() {
        const dialogPromise = this.page.waitForEvent('dialog');
        const dialog = await dialogPromise;
        await dialog.accept();
    }
}