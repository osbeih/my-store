import { Component } from '@angular/core';
import { ProductType } from '../../models/product';
import { CartService } from '../services/cart';


@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  cart: ProductType[];

  name: string = '';
  address: string = '';
  credit: string = '';

  constructor(
    private cartService: CartService
  ) {
    this.cart = []
  }

  ngOnInit() {
    this.cart = this.cartService.getCart();

    const state = history.state;

    if (state) {
      this.name = state.name;
      this.address = state.address;
      this.credit = state.credit;
    }
  }

  subTotal() {
    return this.cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  }

  clearCart() {
    this.cartService.clearCart()
    this.cart = this.cartService.getCart()
  }

}
