import { Component, inject, OnInit, signal } from '@angular/core';
import { GamesService } from '../../../../services/games.service';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertService } from '../../../../services/alert.service';

@Component({
  selector: 'app-game-list',
  standalone: true,
  templateUrl: './game-list.component.html',
  imports: [NgFor, NgIf, FormsModule]
})
export class GameListComponent implements OnInit {

  private service = inject(GamesService);
  private alert = inject(AlertService);
  private router = inject(Router);

  query: string = '';
  genre: string = '';

  games = signal<any[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.search();
  }

  search(): void {
    this.loading.set(true);

    this.service.search(this.query, this.genre).subscribe({
      next: (res) => {
        this.games.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erro ao carregar jogos.');
        this.loading.set(false);
      }
    });
  }

  resetFilters() {
    this.query = '';
    this.genre = '';
    this.search();
  }

  viewDetails(id: string) {
    this.router.navigate(['/games', id]);
  }

  delete(id: string) {
    this.alert.confirm("Tem certeza que deseja excluir este jogo?").then(ok => {
      if (!ok) return;

      this.service.delete(id).subscribe({
        next: () => {
          this.alert.success("Jogo excluído com sucesso!");
          this.search(); // Atualiza lista
        },
        error: () => {
          this.alert.error("Erro ao excluir jogo.");
        }
      });
    });
  }



  add() {
    this.router.navigate(['/games/create']);
  }


}
