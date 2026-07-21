import { Routes } from '@angular/router';

/** Rotte disponibili nell'applicazione. */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./products/products-grid/products-grid').then((module) => module.ProductsGrid),
    title: 'Prodotti | Primo Progetto',
  },
  {
    path: 'cart',
    loadComponent: () => import('./cart/cart/cart').then((module) => module.Cart),
    title: 'Carrello | Primo Progetto',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
