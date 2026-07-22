import { Component, computed, debounced, signal, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { MatIcon } from '@angular/material/icon';
import { Product } from '../../product';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CartService } from '../../services/cart-service';

/** Mostra il catalogo dei prodotti e ne gestisce ricerca e aggiunta al carrello. */
@Component({
  selector: 'app-products-grid',
  imports: [ProductCard, MatIcon, MatInputModule, FormsModule, MatFormFieldModule],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.scss',
})
export class ProductsGrid {
  /** Testo usato per filtrare i prodotti visualizzati. */
  protected readonly searchTerm = signal('');

  /** (SPERIMENTALE)Testo di ricerca aggiornato dopo una breve pausa nella digitazione. */
  protected readonly debouncedSearchTerm = debounced(this.searchTerm, 300);

  /** Prodotti disponibili nel catalogo. */
  protected readonly products = signal<Product[]>([
    {
      id: 1,
      name: 'Mouse Gaming Wireless',
      description: 'Mouse da gaming senza fili con sensore ad alta precisione e illuminazione RGB.',
      price: 89.99,
      originalPrice: 119.99,
    },
    {
      id: 2,
      name: 'Tastiera Meccanica RGB',
      description: 'Tastiera meccanica compatta con switch rapidi e retroilluminazione personalizzabile.',
      price: 129.99,
    },
    {
      id: 3,
      name: 'Monitor Ultra HD 27 Pollici',
      description: 'Monitor 4K da 27 pollici con colori vividi e cornici sottili per lavoro e gaming.',
      price: 349.99,
      originalPrice: 449.99,
    },
    {
      id: 7,
      name: 'Zaino da Viaggio',
      description: 'Zaino capiente e resistente, ideale per viaggi brevi, scuola o lavoro.',
      price: 49.99,
      originalPrice: 69.99,
    },
    {
      id: 8,
      name: 'Borraccia Termica',
      description: 'Borraccia in acciaio inox che mantiene le bevande calde o fredde per molte ore.',
      price: 24.99,
    },
    {
      id: 9,
      name: 'Lampada da Scrivania',
      description: 'Lampada moderna con luce regolabile, perfetta per studiare o lavorare.',
      price: 34.99,
      originalPrice: 44.99,
    },
    {
      id: 10,
      name: 'Set di Tazze in Ceramica',
      description: 'Set elegante di tazze in ceramica, ideale per colazione, tè o caffè.',
      price: 19.99,
    },
    {
      id: 11,
      name: 'Cuscino Ergonomico',
      description: 'Cuscino comodo e morbido pensato per migliorare il comfort durante il riposo.',
      price: 39.99,
      originalPrice: 54.99,
    },
    {
      id: 12,
      name: 'Agenda Settimanale',
      description: 'Agenda pratica per organizzare appuntamenti, attività e obiettivi della settimana.',
      price: 14.99,
    },
  ]);

  /** Servizio usato per aggiungere prodotti al carrello. */
  private readonly cartService = inject(CartService);

  /** Prodotti che corrispondono al testo di ricerca corrente. */
  protected readonly filteredProducts = computed(() => {
    const term = this.debouncedSearchTerm.value().toLocaleLowerCase().trim();
    if (!term) {
      return this.products();
    }
    return this.products().filter((product) =>
      product.name.toLocaleLowerCase().includes(term) ||
      product.description.toLocaleLowerCase().includes(term)
    );
  });

  /**
   * Aggiunge al carrello il prodotto selezionato.
   *
   * @param product Prodotto selezionato nella griglia.
   */
  protected onAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
