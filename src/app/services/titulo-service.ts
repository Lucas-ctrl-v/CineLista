import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Titulo } from '../titulo';

@Service()
export class TituloService {
  private http = inject(HttpClient);
  private urlAPI = 'http://localhost:3000/titulos';

  tituloSelecionado!: Titulo;

  listarTitulos(): Observable<Titulo[]> {
    return this.http.get<Titulo[]>(this.urlAPI);
  }

  pesquisarTitulos(nome: string): Observable<Titulo[]> {
    return this.http.get<Titulo[]>(this.urlAPI + '?nome=' + nome);
  }

  selecionarTitulo(id: number): Observable<Titulo> {
    return this.http.get<Titulo>(this.urlAPI + '/' + id);
  }

  incluirTitulo(titulo: Titulo): Observable<Titulo> {
    return this.http.post<Titulo>(this.urlAPI, titulo);
  }

  editarTitulo(titulo: Titulo): Observable<Titulo> {
    return this.http.put<Titulo>(this.urlAPI + '/' + titulo.id, titulo);
  }

  excluirTitulo(id: number): Observable<Titulo> {
    return this.http.delete<Titulo>(this.urlAPI + '/' + id);
  }
}