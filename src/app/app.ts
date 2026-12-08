import { Component } from '@angular/core';
import { ShopHeader } from './shop-header/shop-header';
import { Catalogue } from './catalogue/catalogue';
import { Footer } from './footer/footer';
import { TaskList } from './task-list/task-list';

@Component({
  selector: 'app-root',
  imports: [ShopHeader, Catalogue, Footer, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}