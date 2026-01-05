import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiConfigService } from '../../../../services/api-config.service';
import { NgIf, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-status',
  templateUrl: './payment-status.component.html',
  styleUrls: ['./payment-status.component.scss'],
  standalone: true,
  imports: [NgIf, JsonPipe, FormsModule]
})
export class PaymentStatusComponent {
  http = inject(HttpClient);
  config = inject(ApiConfigService);

  id = '';
  status: any;

  check() {
    const url = this.config.getGatewayUrl();
    this.http.get(url + '/payments/status/' + this.id)
      .subscribe(res => this.status = res);
  }
}
