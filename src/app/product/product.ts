import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductType } from '../../models/product';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  @Input() product: ProductType;
  @Output() addToCart: EventEmitter<ProductType> = new EventEmitter();

  constructor(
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

  onQuantityChange(value: number) {
    this.product.quantity = value;
    this.cdr.detectChanges();
  }

  onAddToCart(product: ProductType) {
    this.addToCart.emit(product);
  }



}
