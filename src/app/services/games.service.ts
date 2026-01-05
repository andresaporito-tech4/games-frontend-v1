import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ApiConfigService } from "./api-config.service";

@Injectable({ providedIn: 'root' })
export class GamesService {
  http = inject(HttpClient);
  config = inject(ApiConfigService);

  search(query: string, genre: string) {
    return this.http.get<any[]>(`${this.config.getGatewayUrl()}/games`, {
      params: { query, genre }
    });
  }

  getById(id: string) {
    return this.http.get<any>(`${this.config.getGatewayUrl()}/games/${id}`);
  }

  create(data: any) {
    return this.http.post(`${this.config.getGatewayUrl()}/games`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`${this.config.getGatewayUrl()}/games/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`${this.config.getGatewayUrl()}/games/${id}`);
  }

  getAll() {
    return this.http.get<any[]>(`${this.config.getGatewayUrl()}/games`);
  }

}
