import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-menu-componente',
  imports: [RouterLink],
  templateUrl: './menu-componente.html',
  styleUrl: './menu-componente.css'
})
export class MenuComponente {
  constructor(
    public usuarioService: UsuarioService,
    private router: Router
  ) {}

  sair() {
    this.usuarioService.logado = false;
    this.router.navigate(['/login']);
  }
}