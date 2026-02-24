import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';

const { Given, When, Then } = createBdd(test);

//Given
Given('I navigate to the book store', async ({ bookStorePage }) => {
    await bookStorePage.navigateToUrl();
});

//When
When('I input {string} into the BookStore search box', async ({ bookStorePage }, bookName) => {
    await bookStorePage.searchBook(bookName);
});

When ('I access to Login page', async ({ bookStorePage }) => {
    await bookStorePage.navigateToLoginPage();
});

//Then 
Then('I should see multiple books related to {string} in the BookStore results', async ({ bookStorePage }, expectedTitle: string) => {
    const titles = await bookStorePage.getVisibleBookTitles();
    expect(titles).toEqual(
    expect.arrayContaining([
      expect.stringMatching(new RegExp(expectedTitle, 'i'))
    ])
  );
});