import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Propriedade } from '../models/produtor.model';

@Injectable({ providedIn: 'root' })
export class PropriedadeService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/propriedade';

  listarTodas(): Observable<Propriedade[]> {
    return this.http.get<Propriedade[]>(this.url);
  }
}
