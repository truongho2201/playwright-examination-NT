import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';
import { credentials } from '../util/test-data/auth.data';

const { Given, When, Then } = createBdd(test);

//Given
Given('I navigate to the profile page', async ({ profilePage }) => { 
    await profilePage.navigateToProfilePage();
});

//When
When('I stay on the profile page after login successfully', async ({ profilePage }) => {
    expect(await profilePage.getLoggedInUserName()).toBe(credentials.standardUser.username);
    await profilePage.waitBooksToBeVisible();
});

When('I add a book with title {string} with ISBN {string} to my collection', async ({ bookstoreEP },bookTitle, isbn) => {
    await bookstoreEP.createBook(isbn);
});

When('I input {string} into the Profile search box', async ({ profilePage }, bookName) => {
    await profilePage.searchBook(bookName);
});

When ('I click on the delete icon for {string}', async ({ profilePage }, bookTitle) => {
    await profilePage.deleteBookByTitle(bookTitle);
});

When ('I click on OK button of confirmation modal', async ({ profilePage }) => {
    await profilePage.clickOkOnDeleteConfirmation();
});

When ('I click on OK button of alert to confirm deletion', async ({ profilePage }) => {
    await profilePage.clickOkOnAlert();
});

//Then
Then('I should see multiple books related to {string} in the Profile results', async ({ profilePage }, expectedTitle: string) => {
    const titles = await profilePage.getVisibleBookTitles();
    expect(titles).toEqual(
    expect.arrayContaining([
      expect.stringMatching(new RegExp(expectedTitle, 'i'))
    ])
  );
});

Then ('I should not see {string} in the Profile results', async ({ profilePage }, expectedTitle: string) => {
    const titles = await profilePage.getVisibleBookTitles();
    expect(titles).not.toEqual(
    expect.arrayContaining([
      expect.stringMatching(new RegExp(expectedTitle, 'i'))
    ])
  );
});