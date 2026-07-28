import { ComponentFixture, TestBed } from '@angular/core/testing';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';
import { provideRouter } from '@angular/router';
import { Cart } from './cart';
import { CartService } from '../../services/cart-service';
import { Product } from '../../product';

registerLocaleData(localeIt);

describe('Cart', () => {
  let component: Cart;
  let fixture: ComponentFixture<Cart>;
  let cartService: CartService;

  const product: Product = {
    id: 1,
    name: 'Mouse',
    description: 'Mouse wireless',
    price: 10,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cart],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Cart);
    component = fixture.componentInstance;
    cartService = TestBed.inject(CartService);
  });

  it('should show the empty cart state', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Il carrello è vuoto');
  });

  it('should show a product and update its quantity', () => {
    cartService.addToCart(product);
    fixture.detectChanges();

    const addButton = fixture.nativeElement.querySelector(
      'button[aria-label="Aumenta quantità"]',
    ) as HTMLButtonElement;
    addButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(product.name);
    expect(cartService.totalItems()).toBe(2);
  });

  it('should remove a product', () => {
    cartService.addToCart(product);
    fixture.detectChanges();

    const removeButton = fixture.nativeElement.querySelector(
      '.cart__remove-button',
    ) as HTMLButtonElement;
    removeButton.click();
    fixture.detectChanges();

    expect(cartService.items()).toEqual([]);
  });
});
