import { TestBed } from '@angular/core/testing';

import { CartService } from './cart-service';
import { Product } from '../products/product';

describe('CartService', () => {
  let service: CartService;
  const product: Product = {
    id: 1,
    name: 'Mouse',
    description: 'Mouse wireless',
    price: 10,
    originalPrice: 15,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a product and increase its quantity', () => {
    service.addToCart(product);
    service.addToCart(product);

    expect(service.items()).toEqual([{ product, quantity: 2 }]);
    expect(service.totalItems()).toBe(2);
    expect(service.provisionalTotal()).toBe(20);
  });

  it('should decrease a product quantity', () => {
    service.addToCart(product);
    service.addToCart(product);

    service.decreaseQuantity(product.id);

    expect(service.items()[0].quantity).toBe(1);
  });

  it('should increase a product quantity', () => {
    service.addToCart(product);

    service.increaseQuantity(product.id);

    expect(service.items()[0].quantity).toBe(2);
  });

  it('should not decrease a product quantity below one', () => {
    service.addToCart(product);

    service.decreaseQuantity(product.id);

    expect(service.items()[0].quantity).toBe(1);
  });

  it('should remove a product', () => {
    service.addToCart(product);

    service.removeFromCart(product.id);

    expect(service.items()).toEqual([]);
    expect(service.provisionalTotal()).toBe(0);
  });
});
