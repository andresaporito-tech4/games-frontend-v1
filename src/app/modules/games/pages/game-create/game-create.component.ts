import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { GamesService } from '../../../../services/games.service';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-game-create',
  standalone: true,
  templateUrl: './game-create.component.html',
  imports: [FormsModule, NgIf]
})
export class GameCreateComponent {

  private router = inject(Router);
  private service = inject(GamesService);

  // FORM FIELDS
  title = '';
  genre = '';
  tags = '';
  price: number = 0;

  saving = signal(false);
  error = signal<string | null>(null);

  save() {
    this.saving.set(true);
    this.error.set(null);

    this.service.create({
      title: this.title,
      genre: this.genre,
      tags: this.tags,
      price: this.price
    }).subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/games']); // ✔ volta para a lista ao criar
      },
      error: () => {
        this.error.set('Erro ao criar jogo.');
        this.saving.set(false);
      }
    });
  }

  cancel() {
    this.router.navigate(['/games']);
  }
}
