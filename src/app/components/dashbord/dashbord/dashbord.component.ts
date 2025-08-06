import { Component } from '@angular/core';
import {  OnInit, AfterViewInit } from '@angular/core';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ProductService } from '../../../services/product.service';
import { productModel } from '../../../models/productModel';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule,Routes } from '@angular/router';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-dashbord',
  imports: [CommonModule,HttpClientModule ,RouterModule,RouterLink],
  templateUrl: './dashbord.component.html',
  styleUrl: './dashbord.component.css',
  providers:[ProductService,HttpClientModule]
})
export class DashbordComponent implements OnInit, AfterViewInit{


  ngAfterViewInit(): void {
    const swiper = new Swiper('.swiper-container', {
      modules: [Navigation, Pagination, Autoplay], // اضافه کردن ماژول‌ها
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      }
    });
  }

 
 //product
  myProduct : productModel[] = [];

  // selectProductID : number = 0;

  // myProdctDetails : productModel [] =[];


  constructor ( private prorductService : ProductService){}


  ngOnInit():void{
    this.prorductService.getProducts().subscribe(p => this.myProduct = p);
  }


  // showProductDetails(id : number):void{
  //   this.selectProductID=id;
  // }






  // showProductDetails(id : number):void{
  //   this.productDetailsService.getProductDetails(id).subscribe(y => this.myProdctDetails = y);
  // }



  



}
