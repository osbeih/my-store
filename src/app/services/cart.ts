import { Injectable } from '@angular/core';
import { ProductType } from '../../models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart: ProductType[] = []

  addToCart(product: ProductType) {
    const exist = this.cart.find((p) => p.id === product.id);

    if (exist) {
      exist.quantity += product.quantity
    }
    else {
      this.cart.push(product)
    }
    alert(product.name + " added to cart")
  }

  getCart() {
    return this.cart
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter((product) => product.id !== productId)
  }

  clearCart() {
    this.cart = []
  }

  updateQuantity(productId: number, quantity: number) {
    const product = this.cart.find((p) => p.id === productId);

    if (product) {
      product.quantity = quantity
    }
  }
}
