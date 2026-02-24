import { test as base } from 'playwright-bdd';
import * as API from '../api/index';
import * as Pages from '../page/index';

// type MyFixtures = {
//     bookstoreEP: API.BookStore_Endpoint;
//     loginEP: API.Login_Endpoint;
//     bookStorePage: Pages.BookStorePage;
//     loginPage: Pages.LoginPage;
//     profilePage: Pages.ProfilePage;
// };

type APIFixtures = {
    bookstoreEP: API.BookStore_Endpoint;
    loginEP: API.Login_Endpoint;
};

type PageFixtures = {
    bookStorePage: Pages.BookStorePage;
    loginPage: Pages.LoginPage;
    profilePage: Pages.ProfilePage;
};

export type TestContext = {
  token?: string;
  userId?: string;
  [key: string]: any; 
};

// Can be split into multiple fixtures if needed, but for simplicity, we combine them here
export const test = base.extend<APIFixtures & PageFixtures & { testContext: TestContext }>({
    bookstoreEP: async ({ request, testContext }, use) => {
        const api = new API.BookStore_Endpoint(request, testContext);
        await use(api);
    },
    loginEP: async ({ request, testContext }, use) => {
        const api = new API.Login_Endpoint(request, testContext);
        await use(api);
    },
    bookStorePage: async ({ page, testContext }, use) => {
        const bookStorePage = new Pages.BookStorePage(page, testContext);
        await use(bookStorePage);
    }, 
    loginPage: async ({ page, testContext }, use) => {
        const loginPage = new Pages.LoginPage(page, testContext);
        await use(loginPage);
    },
    profilePage: async ({ page, testContext }, use) => {
        const profilePage = new Pages.ProfilePage(page, testContext);
        await use(profilePage);
    },
    testContext: async ({}, use) => {
    const context: TestContext = {};
    await use(context);
  },
});

export { expect } from '@playwright/test';