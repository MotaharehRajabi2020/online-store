import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { productModel } from '../../models/productModel';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
  providers:[CartService ]

})
export class CartComponent {
   constructor(public cartService: CartService) {}

  removeItem(index: number): void {
    this.cartService.removeFromCart(index);
  }

}
