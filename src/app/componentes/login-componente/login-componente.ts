import {
  ChangeDetectorRef,
  Component,
  inject
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-login-componente',
  imports: [FormsModule, RouterLink],
  templateUrl: './login-componente.html',
  styleUrl: './login-componente.css'
})
export class LoginComponente {
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);

  usuario = '';
  senha = '';
  mostrarErro = false;

  constructor(private router: Router) {}

  entrar() {
    this.mostrarErro = false;

    if (this.usuario.trim() == '' || this.senha.trim() == '') {
      alert('Preencha o usuário e a senha.');
      return;
    }

    this.usuarioService.listarUsuarios().subscribe(usuarios => {
      if (
        this.usuarioService.validarLogin(
          usuarios,
          this.usuario,
          this.senha
        )
      ) {
        this.router.navigate(['/inicio']);
      } else {
        this.mostrarErro = true;
        this.cdr.detectChanges();
      }
    });
  }
}