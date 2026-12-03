import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Titulo } from '../../titulo';
import { TituloService } from '../../services/titulo-service';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-titulo-detalhe-componente',
  imports: [RouterLink],
  templateUrl: './titulo-detalhe-componente.html',
  styleUrl: './titulo-detalhe-componente.css'
})
export class TituloDetalheComponente {
  private tituloService = inject(TituloService);
  private usuarioService = inject(UsuarioService);

  permitido = false;
  titulo!: Titulo;

  constructor(private router: Router) {
    if (!this.usuarioService.logado) {
      this.router.navigate(['/login']);
    } else if (this.tituloService.tituloSelecionado) {
      this.titulo = this.tituloService.tituloSelecionado;
      this.permitido = true;
    } else {
      this.router.navigate(['/titulos']);
    }
  }
}