import { Routes } from '@angular/router';
import { Productos } from './pages/productos/productos';
import { Proveedores } from './pages/proveedores/proveedores';
import { Ordenes } from './pages/ordenes/ordenes';

export const routes: Routes = [
  { path: 'productos', component: Productos },
  { path: 'proveedores', component: Proveedores },
  { path: 'ordenes', component: Ordenes },
  { path: '', redirectTo: 'productos', pathMatch: 'full' }
];
