import { Routes } from '@angular/router';
import { LoginComponente } from './componentes/login-componente/login-componente';
import { InicioComponente } from './componentes/inicio-componente/inicio-componente';
import { TitulosComponente } from './componentes/titulos-componente/titulos-componente';
import { TituloDetalheComponente } from './componentes/titulo-detalhe-componente/titulo-detalhe-componente';
import { TituloCadastroComponente } from './componentes/titulo-cadastro-componente/titulo-cadastro-componente';
import { TituloEdicaoComponente } from './componentes/titulo-edicao-componente/titulo-edicao-componente';
import { UsuarioCadastroComponente } from './componentes/usuario-cadastro-componente/usuario-cadastro-componente';

export const routes: Routes = [
  { path: 'login', component: LoginComponente },
  { path: 'cadastro-usuario', component: UsuarioCadastroComponente },
  { path: 'inicio', component: InicioComponente },
  { path: 'titulos', component: TitulosComponente },
  { path: 'detalhes', component: TituloDetalheComponente },
  { path: 'cadastro', component: TituloCadastroComponente },
  { path: 'edicao', component: TituloEdicaoComponente },
  { path: '', component: LoginComponente }
];