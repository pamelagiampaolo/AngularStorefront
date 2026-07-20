/** Descrive un prodotto disponibile nel catalogo. */
export interface Product {
  /** Identificatore univoco del prodotto. */
  id: number;

  /** Nome del prodotto. */
  name: string;

  /** Descrizione del prodotto. */
  description: string;

  /** Prezzo corrente del prodotto. */
  price: number;

  /** Prezzo precedente del prodotto, quando applicabile. */
  originalPrice?: number;
}
