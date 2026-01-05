import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiConfigService } from './api-config.service';

@Injectable({ providedIn: 'root' })
export class PaymentsService {

  private http = inject(HttpClient);
  private config = inject(ApiConfigService);

  list() {
    return this.http.get<any[]>(`${this.config.getGatewayUrl()}/payments/full`);
  }


  getById(id: string) {
    return this.http.get<any>(
      `${this.config.getGatewayUrl()}/payments/${id}`
    );
  }

  create(data: any) {
    return this.http.post(
      `${this.config.getGatewayUrl()}/payments`,
      data
    );
  }

  delete(id: string) {
    return this.http.delete(
      `${this.config.getGatewayUrl()}/payments/${id}`
    );
  }

  approve(id: string) {
    return this.http.put(
      `${this.config.getGatewayUrl()}/payments/${id}/approve`,
      {}
    );
  }

  reject(id: string) {
    return this.http.put(
      `${this.config.getGatewayUrl()}/payments/${id}/reject`,
      {}
    );
  }

  cancel(id: string) {
    return this.http.put(
      `${this.config.getGatewayUrl()}/payments/${id}/cancel`,
      {}
    );
  }

  getEvents(id: string) {
    return this.http.get<any[]>(
      `${this.config.getGatewayUrl()}/payments/${id}/events`
    );
  }
}
