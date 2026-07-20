import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../products/product';
import { CartItem } from './cart-item';

/** Gestisce lo stato e le operazioni del carrello. */
@Injectable({
  providedIn: 'root',
})
export class CartService {
  /** Elementi attualmente presenti nel carrello. */
  private readonly cartItems = signal<CartItem[]>([]);

  /** Numero complessivo di unità presenti nel carrello. */
  public readonly totalItems = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0),
  );

  /**
   * Aggiunge un'unità del prodotto al carrello.
   *
   * @param product Prodotto da aggiungere.
   */
  public addToCart(product: Product) {
    this.cartItems.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);

      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }
}
