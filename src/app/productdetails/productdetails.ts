import { ChangeDetectorRef, Component } from '@angular/core';
import { ProductType } from '../../models/product';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../services/products';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-productdetails',
  standalone: false,
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails {

  product!: ProductType;

  constructor(
    private cartService: CartService,
    private route: ActivatedRoute,
    private service: Products,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    this.service.getProducts().subscribe((products) => {

      this.product = products.find(
        (product) => product.id === Number(id)
      )!;
      this.product.quantity = 1;
      this.cdr.detectChanges();
    });
  }

  addToCart(product: ProductType) {
    this.cartService.addToCart(product)
  }

  onQuantityChange(value: number) {
    this.product.quantity = value;
    this.cdr.detectChanges();
  }

}

