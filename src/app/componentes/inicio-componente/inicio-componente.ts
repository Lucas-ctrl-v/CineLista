import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-inicio-componente',
  imports: [RouterLink],
  templateUrl: './inicio-componente.html',
  styleUrl: './inicio-componente.css'
})
export class InicioComponente {
  private usuarioService = inject(UsuarioService);

  constructor(private router: Router) {
    if (!this.usuarioService.logado) {
      this.router.navigate(['/login']);
    }
  }
}