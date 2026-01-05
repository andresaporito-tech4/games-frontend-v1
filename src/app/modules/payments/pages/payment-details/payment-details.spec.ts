import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PaymentsService } from '../../../../services/payments.service';
import { NgIf, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-payment-details',
  standalone: true,
  imports: [NgIf, JsonPipe],
  templateUrl: './payment-details.component.html'
})
export class PaymentDetailsComponent {
  route = inject(ActivatedRoute);
  service = inject(PaymentsService);

  payment: any;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.service.getById(id).subscribe(res => this.payment = res);
  }
}
