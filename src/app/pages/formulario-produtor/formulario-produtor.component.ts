import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ProdutorService } from '../../services/produtor.service';
import { LaboratorioService } from '../../services/laboratorio.service';
import { PropriedadeService } from '../../services/propriedade.service';
import { Laboratorio, Propriedade } from '../../models/produtor.model';

@Component({
  selector: 'app-formulario-produtor',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    NgFor, NgIf, ReactiveFormsModule,
    MatIconModule, MatButtonModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatDatepickerModule, MatChipsModule
  ],
  templateUrl: './formulario-produtor.component.html',
  styleUrl: './formulario-produtor.component.scss'
})
export class FormularioProdutorComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly produtorService = inject(ProdutorService);
  private readonly laboratorioService = inject(LaboratorioService);
  private readonly propriedadeService = inject(PropriedadeService);
  private readonly snackBar = inject(MatSnackBar);

  laboratorios = signal<Laboratorio[]>([]);
  propriedades = signal<Propriedade[]>([]);
  editandoId = signal<number | null>(null);
  salvando = signal(false);

  form = this.fb.group({
    nome: ['', Validators.required],
    dataInicial: [null as Date | null],
    dataFinal: [null as Date | null],
    laboratorioId: [null as number | null, Validators.required],
    propriedadeIds: [[] as number[], Validators.required],
    observacoes: ['', [Validators.required, Validators.maxLength(100)]]
  });

  get isEdicao() { return this.editandoId() !== null; }
  get obsLength() { return this.form.get('observacoes')?.value?.length ?? 0; }
  get propriedadesSelecionadas() {
    const ids = this.form.get('propriedadeIds')?.value ?? [];
    return this.propriedades().filter(p => ids.includes(p.id));
  }
  get dataInicialValue(): Date | null {
    return this.form.get('dataInicial')?.value ?? null;
  }
  get dataFinalInvalida(): boolean {
    const ini = this.form.get('dataInicial')?.value as Date | null;
    const fin = this.form.get('dataFinal')?.value as Date | null;
    return !!ini && !!fin && fin < ini;
  }

  ngOnInit() {
    this.laboratorioService.listarTodos().subscribe(data => this.laboratorios.set(data));
    this.propriedadeService.listarTodas().subscribe(data => this.propriedades.set(data));

    this.form.get('dataInicial')?.valueChanges.subscribe(() => {
      const ini = this.form.get('dataInicial')?.value as Date | null;
      const fin = this.form.get('dataFinal')?.value as Date | null;
      if (ini && fin && fin < ini) {
        this.form.get('dataFinal')?.setValue(null);
      }
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editandoId.set(Number(id));
      this.produtorService.buscarPorId(Number(id)).subscribe(p => {
        this.form.patchValue({
          nome: p.nome,
          dataInicial: p.dataInicial ? new Date(p.dataInicial) : null,
          dataFinal: p.dataFinal ? new Date(p.dataFinal) : null,
          laboratorioId: p.laboratorio?.id ?? null,
          propriedadeIds: p.propriedades.map(prop => prop.id),
          observacoes: p.observacoes
        });
      });
    }
  }

  removerPropriedade(id: number) {
    const atual = this.form.get('propriedadeIds')?.value ?? [];
    this.form.get('propriedadeIds')?.setValue(atual.filter(i => i !== id));
  }

  salvar() {
    if (this.form.invalid || this.dataFinalInvalida || this.salvando()) return;
    this.salvando.set(true);

    const v = this.form.value;
    const request = {
      nome: v.nome!,
      dataInicial: v.dataInicial ? (v.dataInicial as Date).toISOString() : null,
      dataFinal: v.dataFinal ? (v.dataFinal as Date).toISOString() : null,
      laboratorioId: v.laboratorioId!,
      propriedadeIds: v.propriedadeIds ?? [],
      observacoes: v.observacoes!
    };

    const op = this.isEdicao
      ? this.produtorService.atualizar(this.editandoId()!, request)
      : this.produtorService.criar(request);

    op.subscribe({
      next: () => {
        this.snackBar.open(
          this.isEdicao ? 'Produtor atualizado com sucesso!' : 'Produtor cadastrado com sucesso!',
          'Fechar',
          { duration: 3000, horizontalPosition: 'end', verticalPosition: 'bottom', panelClass: ['snack-success'] }
        );
        this.router.navigate(['/produtores']);
      },
      error: () => {
        this.salvando.set(false);
        this.snackBar.open('Erro ao salvar produtor.', 'Fechar', {
          duration: 4000, horizontalPosition: 'end', verticalPosition: 'bottom', panelClass: ['snack-error']
        });
      }
    });
  }

  voltar() {
    this.router.navigate(['/produtores']);
  }
}
