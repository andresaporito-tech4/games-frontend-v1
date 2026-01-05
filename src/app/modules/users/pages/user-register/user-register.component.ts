import { Component, inject, signal } from '@angular/core';
import { UsersService } from '../../../../services/users.service';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-register',
  standalone: true,
  templateUrl: './user-register.component.html',
  imports: [FormsModule, NgIf]
})
export class UserRegisterComponent {

  private service = inject(UsersService);
  private router = inject(Router);

  name = '';
  email = '';

  saving = signal(false);
  error = signal<string | null>(null);

  save() {
    this.saving.set(true);
    this.error.set(null);

    this.service.register({
      name: this.name,
      email: this.email
    }).subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/users']);   // Volta para lista
      },
      error: () => {
        this.saving.set(false);
        this.error.set('Erro ao registrar usuário.');
      }
    });
  }

  cancel() {
    this.router.navigate(['/users']);
  }
}
