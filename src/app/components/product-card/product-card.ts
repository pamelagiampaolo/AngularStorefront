import { Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '../../product';

/** Mostra i dettagli di un prodotto e consente di richiederne l'aggiunta al carrello. */
@Component({
  selector: 'app-product-card',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  /** Prodotto visualizzato nella scheda. */
  public readonly product = input.required<Product>();

  /** Etichetta del pulsante che aggiunge il prodotto al carrello. */
  public readonly addToCartButton = input ("Aggiungi al carrello");

  /** Evento emesso quando viene richiesto di aggiungere il prodotto al carrello. */
  public readonly addToCart = output<Product>();

  /** Emette il prodotto visualizzato per richiederne l'aggiunta al carrello. */
  protected onAddToCart() {
    this.addToCart.emit(this.product());
  }
}
