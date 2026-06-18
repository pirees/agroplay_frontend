import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'produtores', pathMatch: 'full' },
  {
    path: 'produtores',
    loadComponent: () =>
      import('./pages/lista-produtores/lista-produtores.component').then(m => m.ListaProdutoresComponent)
  },
  {
    path: 'produtores/novo',
    loadComponent: () =>
      import('./pages/formulario-produtor/formulario-produtor.component').then(m => m.FormularioProdutorComponent)
  },
  {
    path: 'produtores/:id/editar',
    loadComponent: () =>
      import('./pages/formulario-produtor/formulario-produtor.component').then(m => m.FormularioProdutorComponent)
  }
];
