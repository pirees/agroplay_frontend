import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProdutorService } from '../../services/produtor.service';
import { Produtor } from '../../models/produtor.model';
import { ModalObservacoesComponent } from '../../shared/modal-observacoes/modal-observacoes.component';
import { ModalPropriedadesComponent } from '../../shared/modal-propriedades/modal-propriedades.component';

@Component({
  selector: 'app-lista-produtores',
  standalone: true,
  imports: [DatePipe, FormsModule, MatIconModule, MatButtonModule, MatMenuModule],
  templateUrl: './lista-produtores.component.html',
  styleUrl: './lista-produtores.component.scss'
})
export class ListaProdutoresComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly produtorService = inject(ProdutorService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  produtores = signal<Produtor[]>([]);
  searchMode = signal(false);
  searchTerm = signal('');
  currentPage = signal(0);
  readonly pageSize = 7;
  produtorSelecionado = signal<Produtor | null>(null);

  filteredProdutores = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.produtores();
    return this.produtores().filter(p =>
      p.nome.toLowerCase().includes(term) ||
      String(p.id).includes(term)
    );
  });

  paginatedProdutores = computed(() => {
    const start = this.currentPage() * this.pageSize;
    return this.filteredProdutores().slice(start, start + this.pageSize);
  });

  isLastPage = computed(() =>
    (this.currentPage() + 1) * this.pageSize >= this.filteredProdutores().length
  );

  ngOnInit() {
    this.carregarProdutores();
  }

  carregarProdutores() {
    this.produtorService.listarTodos().subscribe(data => {
      this.produtores.set(data);
      this.currentPage.set(0);
    });
  }

  adicionar() {
    this.router.navigate(['/produtores/novo']);
  }

  editar(produtor: Produtor) {
    this.router.navigate(['/produtores', produtor.id, 'editar']);
  }

  excluir(produtor: Produtor) {
    this.produtorService.deletar(produtor.id).subscribe({
      next: () => {
        this.produtores.update(list => list.filter(p => p.id !== produtor.id));
        this.currentPage.set(0);
        this.snackBar.open(`Produtor "${produtor.nome}" excluído com sucesso.`, 'Fechar', {
          duration: 4000,
          horizontalPosition: 'end',
          verticalPosition: 'bottom',
          panelClass: ['snack-success']
        });
      },
      error: () => {
        this.snackBar.open('Erro ao excluir produtor.', 'Fechar', {
          duration: 4000,
          horizontalPosition: 'end',
          verticalPosition: 'bottom',
          panelClass: ['snack-error']
        });
      }
    });
  }

  abrirModalObservacoes(produtor: Produtor) {
    this.dialog.open(ModalObservacoesComponent, {
      data: { observacoes: produtor.observacoes },
      width: '500px'
    });
  }

  abrirModalPropriedades(produtor: Produtor) {
    this.dialog.open(ModalPropriedadesComponent, {
      data: { propriedades: produtor.propriedades },
      width: '500px'
    });
  }

  toggleSearch() {
    this.searchMode.set(true);
    this.searchTerm.set('');
  }

  closeSearch() {
    this.searchMode.set(false);
    this.searchTerm.set('');
    this.currentPage.set(0);
  }

  onSearch() {
    this.currentPage.set(0);
  }

  prevPage() {
    if (this.currentPage() > 0) this.currentPage.update(p => p - 1);
  }

  nextPage() {
    if (!this.isLastPage()) this.currentPage.update(p => p + 1);
  }
}
