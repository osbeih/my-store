import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductType } from '../../models/product';

@Injectable({
  providedIn: 'root',
})
export class Products {
  private http = inject(HttpClient);

  getProducts(): Observable<ProductType[]> {
    return this.http.get<ProductType[]>("/data.json");
  }
}
