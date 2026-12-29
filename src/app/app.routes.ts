import { Routes } from '@angular/router';
import { Login } from './usuario/login/login';

export const routes: Routes = [
  { path: '', component: Login, pathMatch: 'full' },
  { path: 'login', component: Login, pathMatch: 'full' },
  {
    path: 'layout',
    loadChildren: () => import('./compartido/layout.routes').then((m) => m.LAYOUT_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
