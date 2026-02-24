import { APIRequestContext } from '@playwright/test';
import {test, expect, TestContext } from '../fixtures/fixture';

export class BaseAPI {
 
  constructor(protected request: APIRequestContext, protected testContext: TestContext) {
  }

  private getHeaders() {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.testContext.token) {
      headers['Authorization'] = `Bearer ${this.testContext.token}`;
      console.log('token'+ this.testContext.token);
    }

    return headers;
  }

  async get(url: string, params?: any) {
    return await this.request.get(url, { 
      params,
      headers: this.getHeaders(),
     });
  }

  async post(url: string, data: any) {
    return await this.request.post(url, { 
      data,
      headers: this.getHeaders(),
     });
  }

  async put(url: string, data: any) {
    return await this.request.put(url, { 
      data, 
      headers: this.getHeaders() 
    });
  }
  
  async delete(url: string) {
    return await this.request.delete(url, { 
      headers: this.getHeaders() 
     });
  }
}