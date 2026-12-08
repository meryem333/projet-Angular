import { Injectable, computed, signal } from '@angular/core';
import { Product } from './product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private state = signal<Product[]>([]);
  readonly items = this.state.asReadonly();

  readonly count = computed(() => this.state().length);
  readonly total = computed(() =>
    this.state().reduce((sum, p) => sum + p.price, 0)
  );

  add(product: Product) {
    this.state.update(items => [...items, product]);
  }

  clear() {
    this.state.set([]);
  }
}