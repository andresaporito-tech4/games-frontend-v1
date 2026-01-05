import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentsService } from '../../../../services/payments.service';
import { GamesService } from '../../../../services/games.service';
import { UsersService } from '../../../../services/users.service';
import { NgIf, NgFor, DatePipe } from '@angular/common';

@Component({
  selector: 'app-payment-details',
  standalone: true,
  templateUrl: './payment-details.component.html',
  imports: [NgIf, NgFor, DatePipe]
})
export class PaymentDetailsComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private payments = inject(PaymentsService);
  private usersService = inject(UsersService);
  private gamesService = inject(GamesService);

  id = '';

  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  payment = signal<any | null>(null);
  events = signal<any[]>([]);
  user = signal<any | null>(null);
  items = signal<any[]>([]);

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.loadDetails();
  }

  loadDetails() {
    this.loading.set(true);

    this.payments.getById(this.id).subscribe({
      next: (paymentData) => {
        this.payment.set(paymentData);

        // Carregar usuário
        this.usersService.getById(paymentData.user_id).subscribe({
          next: u => this.user.set(u),
          error: () => this.user.set(null)
        });

        // Carregar itens (games)
        const itemIds = paymentData.items ?? [];

        Promise.all(itemIds.map((id: string) => this.gamesService.getById(id).toPromise()))
          .then(games => this.items.set(games))
          .catch(() => this.items.set([]));

        // Eventos
        this.payments.getEvents(this.id).subscribe({
          next: ev => this.events.set(ev),
          error: () => this.events.set([])
        });

        this.loading.set(false);
      },
      error: () => {
        this.error.set('Pagamento não encontrado.');
        this.loading.set(false);
      }
    });
  }

  approve() {
    this.saving.set(true);
    this.payments.approve(this.id).subscribe({
      next: () => {
        this.saving.set(false);
        this.loadDetails(); // atualiza status
      },
      error: () => {
        this.saving.set(false);
        alert('Erro ao aprovar pagamento.');
      }
    });
  }

  reject() {
    this.saving.set(true);
    this.payments.reject(this.id).subscribe({
      next: () => {
        this.saving.set(false);
        this.loadDetails();
      },
      error: () => {
        this.saving.set(false);
        alert('Erro ao rejeitar pagamento.');
      }
    });
  }

  cancel() {
    this.saving.set(true);
    this.payments.cancel(this.id).subscribe({
      next: () => {
        this.saving.set(false);
        this.loadDetails();
      },
      error: () => {
        this.saving.set(false);
        alert('Erro ao cancelar pagamento.');
      }
    });
  }

  back() {
    this.router.navigate(['/payments']);
  }
}
