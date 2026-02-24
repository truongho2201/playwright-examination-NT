import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';
import { credentials } from '../util/test-data/auth.data';

const { Given, When, Then } = createBdd(test);

//Given
Given('Login by API with valid credentials', async ({ loginEP }) => {
    const standardUser = {
        username: credentials.standardUser.username,
        password: credentials.standardUser.password
    };
    await loginEP.login(standardUser.username, standardUser.password);
});