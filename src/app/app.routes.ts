import { Routes } from '@angular/router';
import { ProductsPageComponent } from './features/products/pages/products-page.component';
import { AddProductPageComponent } from './features/products/pages/add-product-page.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/products',
    pathMatch: 'full',
  },
  {
    path: 'products',
    component: ProductsPageComponent,
  },
  {
    path: 'products/add',
    component: AddProductPageComponent,
  },
];
