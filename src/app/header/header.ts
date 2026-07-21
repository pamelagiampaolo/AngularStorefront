import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from './../cart/cart-service';
import { MatBadgeModule } from '@angular/material/badge';
import { RouterLink, RouterLinkActive } from '@angular/router';

/** Mostra l'intestazione dell'applicazione e lo stato sintetico del carrello. */
@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatBadgeModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  /** Servizio usato dal template per leggere lo stato del carrello. */
  protected readonly cartService = inject(CartService);
}
