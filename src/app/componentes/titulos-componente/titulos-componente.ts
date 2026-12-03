import {
  ChangeDetectorRef,
  Component,
  inject
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Titulo } from '../../titulo';
import { TituloService } from '../../services/titulo-service';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-titulos-componente',
  imports: [RouterLink, FormsModule],
  templateUrl: './titulos-componente.html',
  styleUrl: './titulos-componente.css'
})
export class TitulosComponente {
  private tituloService = inject(TituloService);
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);

  titulos: Titulo[] = [];
  nomePesquisa = '';

  constructor(private router: Router) {
    if (!this.usuarioService.logado) {
      this.router.navigate(['/login']);
    } else {
      this.carregarTitulos();
    }
  }

  carregarTitulos() {
    this.tituloService.listarTitulos().subscribe(titulos => {
      this.titulos = titulos;
      this.cdr.detectChanges();
    });
  }

  pesquisar() {
    if (this.nomePesquisa == '') {
      this.carregarTitulos();
    } else {
      this.tituloService
        .pesquisarTitulos(this.nomePesquisa)
        .subscribe(titulos => {
          this.titulos = titulos;
          this.cdr.detectChanges();
        });
    }
  }

  limparPesquisa() {
    this.nomePesquisa = '';
    this.carregarTitulos();
  }

  abrirDetalhes(id?: number) {
    if (id !== undefined) {
      this.tituloService.selecionarTitulo(id).subscribe(titulo => {
        this.tituloService.tituloSelecionado = titulo;
        this.router.navigate(['/detalhes']);
      });
    }
  }
}