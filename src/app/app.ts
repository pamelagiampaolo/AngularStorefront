import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';

/** Componente radice dell'applicazione. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  /** Titolo visualizzato dall'applicazione. */
  protected readonly title = signal('Primo-progetto');
}
