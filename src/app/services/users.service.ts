import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiConfigService } from './api-config.service';

@Injectable({ providedIn: 'root' })
export class UsersService {

  private http = inject(HttpClient);
  private config = inject(ApiConfigService);

  getAll() {
    return this.http.get<any[]>(
      `${this.config.getGatewayUrl()}/users`
    );
  }

  getById(id: string) {
    return this.http.get<any>(
      `${this.config.getGatewayUrl()}/users/${id}`
    );
  }

  register(data: any) {
    return this.http.post(
      `${this.config.getGatewayUrl()}/users/register`,
      data
    );
  }

  update(id: string, data: any) {
    return this.http.put(
      `${this.config.getGatewayUrl()}/users/${id}`,
      data
    );
  }

  delete(id: string) {
    return this.http.delete(
      `${this.config.getGatewayUrl()}/users/${id}`
    );
  }
}
