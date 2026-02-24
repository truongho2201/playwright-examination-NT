import { BaseAPI } from './BaseAPI';
import {test, expect, TestContext} from '../fixtures/fixture';
import { bookPayload } from '../util/payload/bookPayLoad';

export class BookStore_Endpoint extends BaseAPI {
  async createBook(isbn: string) {
    const payload = bookPayload(this.testContext.userId!, isbn);
    return await this.post('/BookStore/v1/Books', payload);
  }
  async updateBook(bookId: string, newData: any) {
    return await this.put(`/BookStore/v1/Books${bookId}`, newData);
  }

    async deleteBook(bookId: string) { 
    return await this.delete(`/BookStore/v1/Books${bookId}`);
  } 
}