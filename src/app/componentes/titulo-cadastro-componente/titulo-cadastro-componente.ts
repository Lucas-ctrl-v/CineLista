import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Titulo } from '../../titulo';
import { TituloService } from '../../services/titulo-service';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-titulo-cadastro-componente',
  imports: [FormsModule],
  templateUrl: './titulo-cadastro-componente.html',
  styleUrl: './titulo-cadastro-componente.css'
})
export class TituloCadastroComponente {
  private tituloService = inject(TituloService);
  private usuarioService = inject(UsuarioService);

  titulo: Titulo = {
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
    }
  }

  carregarImagem(event: any) {
    const foto = event.target.files[0];

    if (foto) {
      this.titulo.caminhoImagem = './/public/img/' + foto.name;
    }
  }

  salvarTitulo() {
    if (
      this.titulo.nome == '' ||
      this.titulo.genero == '' ||
      !(this.titulo.anoLancamento > 0)
    ) {
      alert('Preencha o nome, o gênero e um ano maior que zero.');
      return;
    }

    this.tituloService.incluirTitulo(this.titulo).subscribe(() => {
      this.router.navigate(['/titulos']);
    });
  }

  cancelarCadastro() {
    this.router.navigate(['/titulos']);
  }
}