import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Productlist } from './productlist/productlist';
import { Product } from './product/product';
import { Productdetails } from './productdetails/productdetails';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { CheckoutForm } from './checkout-form/checkout-form';

@NgModule({
  declarations: [App, Productlist, Product, Productdetails, Cart, Checkout, CheckoutForm],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
