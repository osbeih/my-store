import { ChangeDetectorRef, Component } from '@angular/core';
import { ProductType } from '../../models/product';
import { Products } from '../services/products';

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
    private cdr: ChangeDetectorRef
  ) { }

  
  ngOnInit() {
    this.books.getProducts().subscribe((products) => {
      this.products = products;
      this.cdr.detectChanges();
    })
  }

}
