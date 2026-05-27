import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Tarefa } from '../Models/tarefa';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {


  private apiUrl = 'http://localhost:5264/api/tarefas';

  constructor(private http: HttpClient) {}

  // LISTAR TODAS AS TAREFAS
  listar(): Observable<Tarefa[]> {
    return this.http.get<Tarefa[]>(this.apiUrl);
  }

  // CRIAR TAREFA
  criar(tarefa: Tarefa): Observable<Tarefa> {
    return this.http.post<Tarefa>(this.apiUrl, tarefa);
  }

  // ATUALIZAR TAREFA
  atualizar(id: number, tarefa: Tarefa): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      tarefa
    );
  }

  // EXCLUIR TAREFA
  excluir(id: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}