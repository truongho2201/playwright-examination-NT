import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';
import { credentials } from '../util/test-data/auth.data';

const { Given, When, Then } = createBdd(test);

//Given
Given('I navigate to the login page', async ({ loginPage }) => {
    await loginPage.navigateToUrl();
});

//When
When ('I login with valid credentials', async ({ loginPage }) => {
    const standardUser = credentials.standardUser;
    await loginPage.fillLoginForm(standardUser.username, standardUser.password);
    await loginPage.submitLogin();
});

