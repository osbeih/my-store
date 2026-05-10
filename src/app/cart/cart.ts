import { Component, OnInit } from '@angular/core';
import { ProductType } from '../../models/product';
import { CartService } from '../services/cart';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cart: ProductType[];


  constructor(
    private cartService: CartService,
    private router: Router
  ) {
    this.cart = []
  }

  ngOnInit() {
    this.cart = this.cartService.getCart()
  }

  addToCart(product: ProductType) {
    this.cartService.addToCart(product)
  }


  removeFromCart(productId: number) {
    this.cartService.removeFromCart(productId)
    this.cart = this.cartService.getCart()
  }

  clearCart() {
    this.cartService.clearCart()
    this.cart = this.cartService.getCart()
  }

  updateQuantity(productId: number, event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const quantity = Number(selectElement.value);
    this.cartService.updateQuantity(productId, quantity)
    this.cart = this.cartService.getCart()
  }

  subTotal() {
    return this.cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  }

  onCheckout(formData: any) {
    this.router.navigate(['/checkout'], {
      state: formData
    });
    this.cartService.clearCart();
  }

}

