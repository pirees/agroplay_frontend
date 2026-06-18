import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Laboratorio } from '../models/produtor.model';

@Injectable({ providedIn: 'root' })
export class LaboratorioService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/laboratorio';

  listarTodos(): Observable<Laboratorio[]> {
    return this.http.get<Laboratorio[]>(this.url);
  }
}
