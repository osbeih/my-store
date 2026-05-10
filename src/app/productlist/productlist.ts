import { ChangeDetectorRef, Component } from '@angular/core';
import { ProductType } from '../../models/product';
import { Products } from '../services/products';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-productlist',
  standalone: false,
  templateUrl: './productlist.html',
  styleUrl: './productlist.css',
})
export class Productlist {
  products: ProductType[] = [];

  constructor(
    private books: Products,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) { }


  ngOnInit() {
    this.books.getProducts().subscribe((products) => {
      this.products = products;
      this.cdr.detectChanges();
    })
  }

  onAddToCart(product: ProductType) {
    this.cartService.addToCart(product);
  }

}
