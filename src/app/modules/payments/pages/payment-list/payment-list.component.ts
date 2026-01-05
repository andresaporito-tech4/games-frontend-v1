import { Component, inject, OnInit, signal } from '@angular/core';
import { PaymentsService } from '../../../../services/payments.service';
import { Router } from '@angular/router';
import { NgIf, NgFor, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertService } from '../../../../services/alert.service';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  templateUrl: './payment-list.component.html',
  imports: [NgIf, NgFor, DatePipe, FormsModule]
})
export class PaymentListComponent implements OnInit {

  private service = inject(PaymentsService);
  private alert = inject(AlertService);
  private router = inject(Router);

  // filtros
  status = '';
  userId = '';
  filterName = '';


  payments = signal<any[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading.set(true);

    this.service.list().subscribe({
      next: (res) => {
        this.payments.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erro ao carregar pagamentos.');
        this.loading.set(false);
      }
    });
  }

  filter() {
    const list = this.payments();
    let filtered = list;

    if (this.status.trim()) {
      filtered = filtered.filter(p =>
        p.status.toLowerCase() === this.status.toLowerCase()
      );
    }

    if (this.userId.trim()) {
      filtered = filtered.filter(p =>
        p.user_id.toLowerCase().includes(this.userId.toLowerCase())
      );
    }

    if (this.filterName.trim()) {
      filtered = filtered.filter(p =>
        (p.user_name ?? '').toLowerCase().includes(this.filterName.toLowerCase())
      );
    }

    this.payments.set(filtered);
  }


  resetFilters() {
    this.status = '';
    this.userId = '';
    this.load();
  }

  details(id: string) {
    this.router.navigate(['/payments', id]);
  }

  delete(id: string) {
    this.alert.confirm("Deseja realmente excluir este pagamento?").then(ok => {
      if (!ok) return;

      this.service.delete(id).subscribe({
        next: () => {
          this.alert.success("Pagamento excluído com sucesso!");
          this.load(); // Atualiza a lista
        },
        error: () => {
          this.alert.error("Erro ao excluir pagamento.");
        }
      });
    });
  }


  add() {
    this.router.navigate(['/payments/create']);
  }

}
