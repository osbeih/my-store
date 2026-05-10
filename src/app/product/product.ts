import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { ProductType } from '../../models/product';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  @Input() product: ProductType;

  constructor(
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {
    this.product = {
      id: 0,
      name: "",
      price: 0,
      url: "",
      description: "",
      quantity: 0
    };
  }

  ngOnInit() {
    this.product.quantity = 1
  }

  addToCart(product: ProductType) {
    this.cartService.addToCart(product)
  }

  updateQuantity(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const quantity = Number(selectElement.value);
    this.product.quantity = quantity;
    this.cdr.detectChanges();
  }

}
