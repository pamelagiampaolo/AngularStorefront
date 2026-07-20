import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { ProductsGrid } from './products/products-grid/products-grid';

/** Componente radice dell'applicazione. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, ProductsGrid],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  /** Titolo visualizzato dall'applicazione. */
  protected readonly title = signal('Primo-progetto');
}
