import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { productModel } from '../models/productModel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http : HttpClient) { }

  getProducts() : Observable <productModel[]>{
    return this.http.get<productModel[]>("https://fakestoreapi.com/products");
  }


    // متد جدید (برای جزئیات یک محصول) - د
  getProductById(id: number): Observable<productModel> {
    return this.http.get<productModel>(`https://fakestoreapi.com/products/${id}`);
  }
}
