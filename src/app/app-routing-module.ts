import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Productlist } from './productlist/productlist';
import { Productdetails } from './productdetails/productdetails';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';


const routes: Routes = [
  {
    path: '',
    component: Productlist
  },
  {
    path: 'productdetails/:id',
    component: Productdetails
  },
  {
    path: 'cart',
    component: Cart
  },
  {
    path: 'checkout',
    component: Checkout
  }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
