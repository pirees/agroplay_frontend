import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-modal-observacoes',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title class="modal-title">Observações</h2>
    <mat-dialog-content>
      <p class="obs-text">{{ data.observacoes || 'Nenhuma observação registrada.' }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button mat-dialog-close class="btn-fechar">FECHAR</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .modal-title { background: #1B6B5A; color: white; margin: -24px -24px 16px; padding: 16px 24px; font-size: 18px; font-weight: 500; }
    .obs-text { color: #333; line-height: 1.6; min-height: 80px; }
    .btn-fechar { background: #00897B; color: white; }
    mat-dialog-content { min-width: 400px; }
  `]
})
export class ModalObservacoesComponent {
  readonly data = inject(MAT_DIALOG_DATA) as { observacoes: string };
}
