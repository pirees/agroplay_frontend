import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { NgFor } from '@angular/common';
import { Propriedade } from '../../models/produtor.model';

@Component({
  selector: 'app-modal-propriedades',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, NgFor],
  template: `
    <h2 mat-dialog-title class="modal-title">Propriedades ({{ data.propriedades.length }})</h2>
    <mat-dialog-content>
      <div class="prop-list">
        <div class="prop-item" *ngFor="let p of data.propriedades">{{ p.nome }}</div>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button mat-dialog-close class="btn-fechar">FECHAR</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .modal-title { background: #1B6B5A; color: white; margin: -24px -24px 16px; padding: 16px 24px; font-size: 18px; font-weight: 500; }
    .prop-list { min-width: 400px; }
    .prop-item { padding: 12px 0; border-bottom: 1px solid #f0f0f0; color: #333; }
    .prop-item:last-child { border-bottom: none; }
    .btn-fechar { background: #00897B; color: white; }
  `]
})
export class ModalPropriedadesComponent {
  readonly data = inject(MAT_DIALOG_DATA) as { propriedades: Propriedade[] };
}
