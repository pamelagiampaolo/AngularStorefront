import { Product } from "../products/product";

/** Rappresenta un prodotto e la relativa quantità presenti nel carrello. */
export interface CartItem {
  /** Prodotto aggiunto al carrello. */
  product: Product;

  /** Quantità del prodotto presente nel carrello. */
  quantity: number;
}
