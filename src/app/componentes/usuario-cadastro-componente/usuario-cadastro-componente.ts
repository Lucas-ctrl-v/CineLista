import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Usuario } from '../../usuario';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-usuario-cadastro-componente',
  imports: [FormsModule, RouterLink],
  templateUrl: './usuario-cadastro-componente.html',
  styleUrl: './usuario-cadastro-componente.css'
})
export class UsuarioCadastroComponente {
  private usuarioService = inject(UsuarioService);

  novoUsuario: Usuario = {
    nome: '',
    usuario: '',
    senha: ''
  };

  confirmarSenha = '';

  constructor(private router: Router) {}

  cadastrarUsuario() {
    if (
      this.novoUsuario.nome.trim() == '' ||
      this.novoUsuario.usuario.trim() == '' ||
      this.novoUsuario.senha.trim() == '' ||
      this.confirmarSenha.trim() == ''
    ) {
      alert('Preencha todos os campos.');
      return;
    }

    if (this.novoUsuario.senha != this.confirmarSenha) {
      alert('As senhas precisam ser iguais.');
      return;
    }

    this.novoUsuario.nome = this.novoUsuario.nome.trim();
    this.novoUsuario.usuario = this.novoUsuario.usuario.trim();

    this.usuarioService.listarUsuarios().subscribe(usuarios => {
      if (
        this.usuarioService.usuarioExiste(
          usuarios,
          this.novoUsuario.usuario
        )
      ) {
        alert('Esse usuário já está cadastrado. Escolha outro.');
        return;
      }

      this.usuarioService.incluirUsuario(this.novoUsuario).subscribe(() => {
        alert('Cadastro realizado! Entre com seu usuário e senha.');
        this.router.navigate(['/login']);
      });
    });
  }
}