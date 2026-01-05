import { Component, inject, OnInit, signal } from '@angular/core';
import { PaymentsService } from '../../../../services/payments.service';
import { UsersService } from '../../../../services/users.service';
import { GamesService } from '../../../../services/games.service';
import { Router } from '@angular/router';
import {  NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-create',
  standalone: true,
  templateUrl: './payment-create.component.html',
  imports: [FormsModule, NgIf, NgFor]
})
export class PaymentCreateComponent implements OnInit {

  private payments = inject(PaymentsService);
  private usersService = inject(UsersService);
  private gamesService = inject(GamesService);
  private router = inject(Router);

  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  users = signal<any[]>([]);
  games = signal<any[]>([]);

  // Campos:
  userId = '';
  selectedGameId = '';
  items: any[] = [];   // lista de jogos adicionados

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading.set(true);

    Promise.all([
      this.usersService.getAll().toPromise(),
      this.gamesService.getAll().toPromise()
    ]).then(([userList, gameList]) => {
      this.users.set(userList || []);
      this.games.set(gameList || []);
      this.loading.set(false);
    }).catch(() => {
      this.error.set("Erro ao carregar usuários e jogos.");
      this.loading.set(false);
    });
  }

  addItem() {
    if (!this.selectedGameId) return;

    const game = this.games().find(g => g.id === this.selectedGameId);
    if (!game) return;

    // Evitar duplicado
    if (this.items.some(i => i.id === game.id)) return;

    this.items.push(game);
    this.selectedGameId = '';
  }

  removeItem(id: string) {
    this.items = this.items.filter(i => i.id !== id);
  }

  save() {
    if (!this.userId) {
      this.error.set("Selecione um usuário.");
      return;
    }

    if (this.items.length === 0) {
      this.error.set("Adicione pelo menos um jogo.");
      return;
    }

    this.saving.set(true);
    this.error.set(null);

    this.payments.create({
      userId: this.userId,
      items: this.items.map(i => i.id)   // envia apenas IDs
    }).subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/payments']);
      },
      error: () => {
        this.error.set("Erro ao criar pagamento.");
        this.saving.set(false);
      }
    });
  }

  cancel() {
    this.router.navigate(['/payments']);
  }
}
