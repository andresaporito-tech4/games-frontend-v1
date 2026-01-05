import { Component, inject, OnInit, signal } from '@angular/core';
import { UsersService } from '../../../../services/users.service';
import { Router } from '@angular/router';
import { NgIf, NgFor, DatePipe } from '@angular/common';
import { AlertService } from '../../../../services/alert.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  templateUrl: './user-list.component.html',
  imports: [NgIf, NgFor, DatePipe]
})
export class UserListComponent implements OnInit {

  private service = inject(UsersService);
  private router = inject(Router);
  private alert = inject(AlertService);

  users = signal<any[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading.set(true);

    this.service.getAll().subscribe({
      next: (res) => {
        this.users.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erro ao carregar usuários.');
        this.loading.set(false);
      }
    });
  }

  viewDetails(id: string) {
    this.router.navigate(['/users', id]);
  }

  add() {
    this.router.navigate(['/users/register']);
  }

  delete(id: string) {
    this.alert.confirm("Deseja realmente excluir este usuário?").then(ok => {
      if (!ok) return;

      this.service.delete(id).subscribe({
        next: () => {
          this.alert.success("Usuário excluído com sucesso!");
          this.load(); // Atualiza lista
        },
        error: () => {
          this.alert.error("Erro ao excluir usuário.");
        }
      });
    });
  }

}
