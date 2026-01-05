import { Component, inject, OnInit, signal } from '@angular/core';
import { UsersService } from '../../../../services/users.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertService } from '../../../../services/alert.service';

@Component({
  selector: 'app-user-details',
  standalone: true,
  templateUrl: './user-details.component.html',
  imports: [NgIf, FormsModule, DatePipe]
})
export class UserDetailsComponent implements OnInit {

  private service = inject(UsersService);
  private route = inject(ActivatedRoute);
  private alert = inject(AlertService);
  private router = inject(Router);

  id = '';
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  name = '';
  email = '';
  createdAt = '';

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.load();
  }

  load() {
    this.loading.set(true);

    this.service.getById(this.id).subscribe({
      next: (user) => {
        this.name = user.name;
        this.email = user.email;
        this.createdAt = user.created_at;
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Usuário não encontrado.');
        this.loading.set(false);
      }
    });
  }

  save() {
    this.saving.set(true);

    this.service.update(this.id, {
      name: this.name,
      email: this.email
    }).subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/users']);
      },
      error: () => {
        this.saving.set(false);
        this.error.set('Erro ao atualizar usuário.');
      }
    });
  }

  delete() {
    this.alert.confirm("Deseja realmente excluir este usuário?").then(ok => {
      if (!ok) return;

      this.service.delete(this.id).subscribe({
        next: () => {
          this.alert.success("Usuário excluído com sucesso!");
          this.router.navigate(['/users']);
        },
        error: () => {
          this.alert.error("Erro ao excluir usuário.");
        }
      });
    });
  }


  back() {
    this.router.navigate(['/users']);
  }
}
