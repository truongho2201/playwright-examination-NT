import { BaseAPI } from './BaseAPI';
import {test, expect, TestContext} from '../fixtures/fixture';
import { credentials } from '../util/test-data/auth.data';
import { APIRequestContext } from 'playwright-core';

export class Login_Endpoint extends BaseAPI {
    private loginEndpoint = '/Account/v1/Login';

    constructor(request: APIRequestContext, testContext: TestContext) {
    super(request, testContext);
  }
  
  async login(username: string, password: string) {
    const payload = { 
      userName: username, 
      password: password 
    };

    const response = await this.post(this.loginEndpoint, payload);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();    
    this.testContext.token = responseBody.token;
    this.testContext.userId = responseBody.userId;
  }
}