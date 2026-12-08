import { Component, inject, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../product.model';
import { CartService } from '../cart';

@Component({
  selector: 'app-catalogue',
  imports: [ProductCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class Catalogue {
  private cart = inject(CartService);

  products = signal<Product[]>([
    { id: 1, name: 'Casque audio', price: 249, inStock: true },
    { id: 2, name: 'Souris sans fil', price: 89, inStock: true },
    { id: 3, name: 'Clavier mécanique', price: 109, inStock: true },
    { id: 4, name: 'Tapis de souris', price: 49, inStock: true }
  ]);

  onAddToCart(id: number) {
    const product = this.products().find(p => p.id === id);
    if (product) {
      this.cart.add(product);
    }
  }
}