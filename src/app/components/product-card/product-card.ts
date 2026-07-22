import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Product } from '../../product';

/** Visualizza un prodotto del catalogo e comunica la richiesta di aggiunta al carrello. */
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, MatButtonModule, MatCardModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  public readonly product = input.required<Product>();
  public readonly showProductCode = input<boolean>({
    required: false,
    defaultValue: false,
  });
  public readonly showAddButton = input<boolean>({
    required: false,
    defaultValue: true,
  });
  public readonly addToCart = output<Product>();

  protected onAddToCart(): void {
    this.addToCart.emit(this.product());
  }
}
