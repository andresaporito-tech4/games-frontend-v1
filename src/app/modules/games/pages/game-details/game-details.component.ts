import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GamesService } from '../../../../services/games.service';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertService } from '../../../../services/alert.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-game-details',
    standalone: true,
    templateUrl: './game-details.component.html',
    imports: [FormsModule, NgIf]
})
export class GameDetailsComponent implements OnInit {

    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private service = inject(GamesService);
    private alert = inject(AlertService);

    id = '';

    loading = signal(true);
    saving = signal(false);
    error = signal<string | null>(null);

    title = '';
    genre = '';
    tags = '';
    price: number = 0;

    ngOnInit(): void {
        this.id = this.route.snapshot.paramMap.get('id') ?? '';

        this.service.getById(this.id).subscribe({
            next: (game) => {
                this.title = game.title;
                this.genre = game.genre;
                this.tags = game.tags;
                this.price = game.price;

                this.loading.set(false);
            },
            error: () => {
                this.error.set('Jogo não encontrado.');
                this.alert.error("Jogo não encontrado.");
                this.loading.set(false);
            }
        });
    }

    save() {
        this.saving.set(true);

        this.service.update(this.id, {
            title: this.title,
            genre: this.genre,
            tags: this.tags,
            price: this.price
        }).subscribe({
            next: () => {
                this.saving.set(false);
                this.alert.success("Jogo atualizado!");
                this.router.navigate(['/games']);
            },
            error: () => {
                this.saving.set(false);
                this.alert.error("Erro ao salvar jogo.");
            }
        });
    }

    delete() {
        this.alert.confirm("Deseja realmente excluir este jogo?").then(ok => {
            if (!ok) return;

            this.service.delete(this.id).subscribe({
                next: () => {
                    this.alert.success("Jogo excluído!");
                    this.router.navigate(['/games']);
                },
                error: () => {
                    this.alert.error("Erro ao excluir jogo.");
                }
            });
        });
    }



    back() {
        this.router.navigate(['/games']);
    }
}
