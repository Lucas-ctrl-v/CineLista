import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Titulo } from '../../titulo';
import { TituloService } from '../../services/titulo-service';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-titulo-edicao-componente',
  imports: [FormsModule],
  templateUrl: './titulo-edicao-componente.html',
  styleUrl: './titulo-edicao-componente.css'
})
export class TituloEdicaoComponente {
  private tituloService = inject(TituloService);
  private usuarioService = inject(UsuarioService);

  permitido = false;
  exibirConfirmacao = false;

  titulo: Titulo = {
    id: 0,
    nome: '',
    tipo: 'Filme',
    genero: '',
    anoLancamento: 0,
    sinopse: '',
    caminhoImagem: '',
    situacao: 'Quero assistir'
  };

  constructor(private router: Router) {
    if (!this.usuarioService.logado) {
      this.router.navigate(['/login']);
    } else if (this.tituloService.tituloSelecionado) {
      this.titulo = {
        id: this.tituloService.tituloSelecionado.id,
        nome: this.tituloService.tituloSelecionado.nome,
        tipo: this.tituloService.tituloSelecionado.tipo,
        genero: this.tituloService.tituloSelecionado.genero,
        anoLancamento:
          this.tituloService.tituloSelecionado.anoLancamento,
        sinopse: this.tituloService.tituloSelecionado.sinopse,
        caminhoImagem:
          this.tituloService.tituloSelecionado.caminhoImagem,
        situacao: this.tituloService.tituloSelecionado.situacao
      };

      this.permitido = true;
    } else {
      this.router.navigate(['/titulos']);
    }
  }

  carregarImagem(event: any) {
    const foto = event.target.files[0];

    if (foto) {
      this.titulo.caminhoImagem = './/public/img/' + foto.name;
    }
  }

  salvarAlteracoes() {
    if (
      this.titulo.nome == '' ||
      this.titulo.genero == '' ||
      !(this.titulo.anoLancamento > 0)
    ) {
      alert('Preencha o nome, o gênero e um ano maior que zero.');
      return;
    }

    if (this.titulo.id !== undefined) {
      this.tituloService.editarTitulo(this.titulo).subscribe(titulo => {
        this.tituloService.tituloSelecionado = titulo;
        this.router.navigate(['/detalhes']);
      });
    }
  }

  cancelarEdicao() {
    this.router.navigate(['/detalhes']);
  }

  abrirConfirmacao() {
    this.exibirConfirmacao = true;
  }

  cancelarExclusao() {
    this.exibirConfirmacao = false;
  }

  confirmarExclusao() {
    if (this.titulo.id !== undefined) {
      this.tituloService.excluirTitulo(this.titulo.id).subscribe(() => {
        this.router.navigate(['/titulos']);
      });
    }
  }
}