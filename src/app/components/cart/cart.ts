import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { ProductCard } from '../product-card/product-card';

/** Visualizza gli elementi del carrello e il riepilogo provvisorio dell'ordine. */
@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, MatButtonModule, MatCardModule, MatIconModule, RouterLink, ProductCard],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart {
  /** Servizio che espone lo stato condiviso del carrello. */
  protected readonly cartService = inject(CartService);

  /**
   * Aumenta di un'unità la quantità del prodotto indicato.
   *
   * @param productId Identificatore del prodotto da aggiornare.
   */
  protected increaseQuantity(productId: number): void {
    this.cartService.increaseQuantity(productId);
  }

  /**
   * Riduce di un'unità la quantità del prodotto indicato.
   *
   * @param productId Identificatore del prodotto da aggiornare.
   */
  protected decreaseQuantity(productId: number): void {
    this.cartService.decreaseQuantity(productId);
  }

  /**
   * Elimina il prodotto indicato dal carrello.
   *
   * @param productId Identificatore del prodotto da eliminare.
   */
  protected removeProduct(productId: number): void {
    this.cartService.removeFromCart(productId);
  }
}
