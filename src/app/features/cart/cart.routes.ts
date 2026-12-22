import { Routes } from "@angular/router";

export const CART_ROUTES: Routes = [
    { 
        path: '',
        loadComponent: () => import('./pages/cart-detail/cart-detail.component').then(m => m.CartDetailComponent)
    }
]