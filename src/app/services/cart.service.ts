import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { productModel } from '../models/productModel';
import { Observable } from 'rxjs';@Injectable({
  providedIn: 'root'
})
export class CartService {

 private cartItems: productModel[] = [];

  constructor() {
    this.loadCart();
  }

  addToCart(product: productModel): void {
    this.cartItems.push(product);
    this.saveCart();
  }

  removeFromCart(index: number): void {
    this.cartItems.splice(index, 1);
    this.saveCart();
  }

  getCartItems(): productModel[] {
    return [...this.cartItems];
  }

  clearCart(): void {
    this.cartItems = [];
    localStorage.removeItem('cart');
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => {
      return total + parseFloat(item.price);
    }, 0);
  }

  private saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  private loadCart(): void {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      this.cartItems = JSON.parse(cartData);
    }
  }
}
