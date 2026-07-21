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

  /** Elementi del carrello esposti in sola lettura ai componenti. */
  public readonly items = this.cartItems.asReadonly();

  /** Numero complessivo di unità presenti nel carrello. */
  public readonly totalItems = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0),
  );

  /** Totale provvisorio calcolato con i prezzi correnti dei prodotti. */
  public readonly provisionalTotal = computed(() =>
    this.cartItems().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );

  /**
   * Aggiunge un'unità del prodotto al carrello.
   *
   * @param product Prodotto da aggiungere.
   */
  public addToCart(product: Product) {
    const productAlreadyInCart = this.cartItems().some((item) => item.product.id === product.id);

    if (productAlreadyInCart) {
      this.increaseQuantity(product.id);
      return;
    }

    this.cartItems.update((items) => [...items, { product, quantity: 1 }]);
  }

  /**
   * Aumenta di un'unità la quantità di un prodotto già presente nel carrello.
   *
   * @param productId Identificatore del prodotto da aggiornare.
   */
  public increaseQuantity(productId: number): void {
    this.cartItems.update((items) =>
      items.map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  /**
   * Riduce di un'unità la quantità del prodotto, senza scendere sotto uno.
   *
   * @param productId Identificatore del prodotto da aggiornare.
   */
  public decreaseQuantity(productId: number): void {
    this.cartItems.update((items) =>
      items.map((item) =>
        item.product.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  /**
   * Rimuove completamente un prodotto dal carrello.
   *
   * @param productId Identificatore del prodotto da rimuovere.
   */
  public removeFromCart(productId: number): void {
    this.cartItems.update((items) => items.filter((item) => item.product.id !== productId));
  }
}
