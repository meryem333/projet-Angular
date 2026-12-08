import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../cart';

@Component({
  selector: 'app-shop-header',
  imports: [CurrencyPipe],
  templateUrl: './shop-header.html',
  styleUrl: './shop-header.scss'
})
export class ShopHeader {
  cart = inject(CartService);
}
