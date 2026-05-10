import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-checkout-form',
  standalone: false,
  templateUrl: './checkout-form.html',
  styleUrl: './checkout-form.css',
})
export class CheckoutForm {
  name: string = '';
  address: string = '';
  credit: string = '';


  @Output() checkout: EventEmitter<any> = new EventEmitter();

  constructor(
    private router: Router,
    private cartService: CartService
  ) { }

  onSubmit(form: any) {
    this.router.navigate(['/checkout'], {
      state: {
        name: this.name,
        address: this.address,
        credit: this.credit
      }
    });
    this.cartService.clearCart();
  }

}
