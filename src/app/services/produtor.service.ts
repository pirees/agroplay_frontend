import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produtor, ProdutorRequest } from '../models/produtor.model';

@Injectable({ providedIn: 'root' })
export class ProdutorService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/produtor';

  listarTodos(): Observable<Produtor[]> {
    return this.http.get<Produtor[]>(this.url);
  }

  buscarPorId(id: number): Observable<Produtor> {
    return this.http.get<Produtor>(`${this.url}/${id}`);
  }

  criar(request: ProdutorRequest): Observable<Produtor> {
    return this.http.post<Produtor>(this.url, request);
  }

  atualizar(id: number, request: ProdutorRequest): Observable<Produtor> {
    return this.http.put<Produtor>(`${this.url}/${id}`, request);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
