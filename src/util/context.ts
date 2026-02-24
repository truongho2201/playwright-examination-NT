import { test as base } from 'playwright-bdd';

export type TestContext = {
  token?: string;
  userId?: string;
  [key: string]: any; 
};

export const test = base.extend<{ testContext: TestContext }>({
  testContext: async ({}, use) => {
    const context: TestContext = {};
    await use(context);
  },
});

export { expect } from '@playwright/test';