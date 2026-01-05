import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GamesService } from '../../services/games.service';
import { UsersService } from '../../services/users.service';
import { PaymentsService } from '../../services/payments.service';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    NgIf,
    NgFor
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  private games = inject(GamesService);
  private users = inject(UsersService);
  private payments = inject(PaymentsService);

  loading = signal(true);

  totalGames = signal(0);
  totalUsers = signal(0);
  totalPayments = signal(0);
  pendingPayments = signal(0);

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading.set(true);

    Promise.all([
      this.games.getAll().toPromise(),
      this.users.getAll().toPromise(),
      this.payments.list().toPromise(),
    ])
      .then(([g, u, p]) => {

        this.totalGames.set(g?.length ?? 0);
        this.totalUsers.set(u?.length ?? 0);
        this.totalPayments.set(p?.length ?? 0);
        this.pendingPayments.set(p?.filter((x: any) => x.status === 'pending').length ?? 0);

        this.loading.set(false);
      })
      .catch(() => {
        this.loading.set(false);
      });
  }
}
