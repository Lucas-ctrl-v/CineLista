import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../usuario';

@Service()
export class UsuarioService {
  private http = inject(HttpClient);
  private urlAPI = 'http://localhost:3000/usuarios';

  logado = false;

  listarUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.urlAPI);
  }

  incluirUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.urlAPI, usuario);
  }

  usuarioExiste(usuarios: Usuario[], nomeUsuario: string): boolean {
    for (const usuarioCadastrado of usuarios) {
      if (usuarioCadastrado.usuario === nomeUsuario) {
        return true;
      }
    }

    return false;
  }

  validarLogin(
    usuarios: Usuario[],
    usuario: string,
    senha: string
  ): boolean {
    this.logado = false;

    for (const usuarioCadastrado of usuarios) {
      if (
        usuarioCadastrado.usuario === usuario &&
        usuarioCadastrado.senha === senha
      ) {
        this.logado = true;
        return true;
      }
    }

    return false;
  }
}