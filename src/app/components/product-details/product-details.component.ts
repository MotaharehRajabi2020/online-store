import { Component ,OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { productModel } from '../../models/productModel';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule,Routes } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule,HttpClientModule,RouterModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
  providers:[ProductService,HttpClientModule,CartService ]

})
export class ProductDetailsComponent implements OnInit{
  product: productModel | undefined;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService // اضافه کردن سرویس سبد خرید

  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.product = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching product:', err);
        this.loading = false;
      }
    });
  }

  // افزودن محصول به سبد خرید
 addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product);
      alert(`${this.product.title} به سبد خرید اضافه شد`);
    }
  }

}
