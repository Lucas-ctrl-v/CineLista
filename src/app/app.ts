import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponente } from './componentes/menu-componente/menu-componente';

@Component({
  imports: [RouterOutlet, MenuComponente],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('CineLista');
}
