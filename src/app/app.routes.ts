import { Routes } from '@angular/router';
import { SignInComponent } from './components/shared/auth/sign-in/sign-in.component';
import { DashbordComponent } from './components/dashbord/dashbord/dashbord.component';
import { authGuard } from './guards/auth.guard';
import { SignUpComponent } from './components/shared/auth/sign-up/sign-up.component';
import { VerifyComponent } from './components/shared/auth/verify/verify.component';
import { ForgotPasswordComponent } from './components/shared/forgot-password/forgot-password.component';
import { MapComponent } from './components/map/map.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
export const routes: Routes = [
    {path:'', redirectTo:'SignIn',pathMatch:'full'},
    {path:'SignIn',component:SignInComponent},
    { path: 'SignUp', component: SignUpComponent },
    {path:'Verify',component:VerifyComponent},
    {path:'ForgotPassword' ,component:ForgotPasswordComponent},
    {path:'Map' ,component:MapComponent},
    {path: 'products/:id',component:ProductDetailsComponent},
    { path: 'cart', component: CartComponent },
    { path: 'checkout', component:CheckoutComponent},


    {path:'Dashboard' ,component:DashbordComponent, canActivate: [authGuard] },
];
