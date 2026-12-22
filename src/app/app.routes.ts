import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { AuthLayoutComponent } from './core/layout/auth-layout/auth-layout.component';
import { authGuard } from './core/auth/guards/auth.guard';
import { adminGuard } from './core/auth/guards/admin.guard';
import { DashboardLayoutComponent } from './core/layout/dashboard-layout/dashboard-layout.component';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            { path: '', loadChildren: () => import('./features/website/website.routes').then(m => m.WEBSITE_ROUTES) },
            { path: 'products', loadChildren: () => import('./features/products/products.routes').then(m => m.PRODUCTS_ROUTES), data: { view: 'cards' } },
            { path: 'users', loadChildren: () => import('./features/users/users.routes').then(m => m.USERS_ROUTES) },
            { path: 'cart', loadChildren: () => import('./features/cart/cart.routes').then(m => m.CART_ROUTES) },
            { path: 'orders', loadChildren: () => import('./features/orders/orders.routes').then(m => m.ORDERS_ROUTES) }
        ]
    },
    {
        path: 'auth',
        component: AuthLayoutComponent,
        children: [
            { path: '', loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES) }
        ]
    },
    {
        path: 'dashboard',
        canActivate: [authGuard, adminGuard],
        component: DashboardLayoutComponent,
        children: [
            { path: '', loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)},
            { path: 'products', loadChildren: () => import('./features/products/products.routes').then(m => m.PRODUCTS_ROUTES), data: { view: 'table' } }, // data permite asociar información estática a una ruta y acceder a ella desde el componente mediante ActivatedRoute.
            { path: 'categories', loadChildren: () => import('./features/categories/categories.routes').then(m => m.CATEGORIES_ROUTES) }
        ],
    },
    {
        path: '**',
        loadComponent: () => import('./features/website/pages/not-found/not-found.component').then(m => m.NotFoundComponent)
    }
];
