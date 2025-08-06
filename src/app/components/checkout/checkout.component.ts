import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';



@Component({
  selector: 'app-checkout',
  imports: [CommonModule,RouterModule,FormsModule,ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
  providers:[CartService ]

})
export class CheckoutComponent {
 checkoutForm: FormGroup;
  isSubmitted = false;

  constructor(
    public cartService: CartService,
    private fb: FormBuilder
  ) {
    this.checkoutForm = this.fb.group({
      fullName: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[\u0600-\u06FF\s]+$/)
      ]],
      address: ['', [
        Validators.required,
        Validators.minLength(10)
      ]],
      creditCard: ['', [
        Validators.required,
        Validators.pattern(/^\d{16}$/),
        Validators.min(1000000000000000),
        Validators.max(9999999999999999)
      ]],
      terms: [false, Validators.requiredTrue]
    });
  }

  get fc() {
    return this.checkoutForm.controls;
  }

  onSubmit(): void {
    this.isSubmitted = true;
    
    if (this.cartService.getCartItems().length === 0) {
      alert('سبد خرید شما خالی است');
      return;
    }

    if (this.checkoutForm.invalid) {
      return;
    }

    const orderData = {
      ...this.checkoutForm.value,
      products: this.cartService.getCartItems(),
      total: this.cartService.getTotalPrice()
    };

    console.log('سفارش:', orderData);
    alert(`سفارش ${orderData.fullName} با موفقیت ثبت شد!`);
    this.cartService.clearCart();
    this.checkoutForm.reset();
    this.isSubmitted = false;
  }
}
