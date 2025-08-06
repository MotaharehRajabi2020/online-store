import { Component,AfterViewInit } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import * as L from 'leaflet';
import 'leaflet-control-geocoder';
import { CommonModule } from '@angular/common'; // اضافه کردن این خط



@Component({
  selector: 'app-map',
  imports: [RouterLink,CommonModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent implements AfterViewInit {


  private map!: L.Map;
  private markersLayer = L.layerGroup();
  selectedMall: any = null;

  private shoppingMalls = [
    { 
      lat: 36.297, 
      lng: 59.606, 
      name: 'مرکز خرید الماس شرق', 
      address: 'مشهد، بلوار وکیل‌آباد، نبش وکیل‌آباد 24'
    },
    { 
      lat: 36.298, 
      lng: 59.608, 
      name: 'مرکز خرید آلتون', 
      address: 'مشهد، بلوار احمدآباد، بین احمدآباد 10 و 12'
    },
    { 
      lat: 36.331, 
      lng: 59.543, 
      name: 'مجتمع تجاری پروما', 
      address: 'مشهد، بلوار سجاد، جنب پارک سجاد'
    },
    { 
      lat: 36.335, 
      lng: 59.548, 
      name: 'مرکز خرید تابان', 
      address: 'مشهد، بلوار سجاد، روبروی دانشگاه فردوسی'
    },
    { 
      lat: 36.319, 
      lng: 59.595, 
      name: 'مجتمع تجاری کیان', 
      address: 'مشهد، بلوار پیروزی، نبش پیروزی 30'
    },
    
   {
    lat: 36.286, lng: 59.591, 
    name: 'مرکز خرید وصال', 
    address: 'مشهد، بلوار احمدآباد، نبش وصال 5'
   },
   {
    lat: 36.310, lng: 59.568, 
    name: 'مرکز خرید خورشید', 
    address: 'مشهد، بلوار خورشید، بین خورشید 12 و 14'

   },
   {
    lat: 36.290, lng: 59.580, 
    name: 'مرکز خرید ثامن', 
    address: 'مشهد، بلوار شهید کلانتری، روبروی حرم مطهر'
   },
   {
    lat: 36.325, lng: 59.540, 
    name: 'مرکز خرید پردیس', 
    address: 'مشهد، بلوار سجاد، جنب پردیس تئاتر'
   },
   {
    lat: 36.315, lng: 59.550, 
    name: 'مرکز خرید گلشن', 
    address: 'مشهد، بلوار معلم، بین معلم 15 و 17'
  },
  {
    lat: 36.300, lng: 59.590, 
    name: 'مرکز خرید آفتاب', 
    address: 'مشهد، بلوار پیروزی، نبش آفتاب 12'
  },
  {
     lat: 36.295, lng: 59.585, 
    name: 'مرکز خرید سپاد', 
    address: 'مشهد، بلوار شهید قرنی، جنب بانک سپه'
  },
  {
     lat: 36.285, lng: 59.595, 
    name: 'مرکز خرید رضا', 
    address: 'مشهد، بلوار امام رضا، نبش کوچه 15'
  },
  {
     lat: 36.275, lng: 59.600, 
    name: 'مرکز خرید مروارید', 
    address: 'مشهد، بلوار دانشجو، بین دانشجو 20 و 22'
  }
  ];

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    try {
      this.map = L.map('map', {
        center: [36.297, 59.606],
        zoom: 12,
        preferCanvas: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
      }).addTo(this.map);

      this.setupMarkers();
      this.addMapControls();

    } catch (error) {
      console.error('خطا در ایجاد نقشه:', error);
    }
  }

  private setupMarkers(): void {
    const redIcon = this.createMarkerIcon();
    this.markersLayer = L.layerGroup().addTo(this.map);

    this.shoppingMalls.forEach(mall => {
      const marker = L.marker([mall.lat, mall.lng], { icon: redIcon })
        .bindPopup(`<b>${mall.name}</b><br>${mall.address}`)
        .on('click', () => this.showMallInfo(mall));
      
      this.markersLayer.addLayer(marker);
    });
  }

  private createMarkerIcon(): L.Icon {
    return L.icon({
      iconUrl: 'assets/img/marker-icon-red.png',
      shadowUrl: 'assets/img/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34]
    });
  }

  private addMapControls(): void {
    L.control.zoom({ position: 'topright' }).addTo(this.map);
    L.control.scale().addTo(this.map);
  }

  showMallInfo(mall: any): void {
    this.selectedMall = mall;
  }






  
  // اضافه کردن متد جدید برای دکمه مشاهده جزئیات
  showMallDetails(): void {
    if (this.selectedMall) {
      // اینجا می‌توانید عملیات مورد نظر را انجام دهید
      console.log('نمایش جزئیات مرکز خرید:', this.selectedMall);
      
      // مثال: نمایش آدرس در alert
      alert(`جزئیات مرکز خرید:\nنام: ${this.selectedMall.name}\nآدرس: ${this.selectedMall.address}`);
      
      // یا می‌توانید به صفحه جزئیات هدایت کنید:
      // this.router.navigate(['/mall-details', this.selectedMall.id]);
    }
  }
}
