import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { ListadoEspecialidad } from '../especialidad/pages/listado-especialidad/listado-especialidad';

export const LAYOUT_ROUTES: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'especialidades',
        component: ListadoEspecialidad,
        pathMatch: 'full',
      },
      {
        path: '**',
        redirectTo: 'dashboard',
      },
    ],
  },
];
