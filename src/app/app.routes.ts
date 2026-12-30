import { Routes } from '@angular/router';
import { ROUTES } from '@constants/routes.constants';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('@layouts/public-layout').then((m) => m.PublicLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: ROUTES.inscription },
      {
        path: ROUTES.inscription,
        loadChildren: () =>
          import('@features/inscription/inscription.routes').then((m) => m.inscriptionRoutes),
      },
      {
        path: ROUTES.guide,
        title: 'Quand utiliser ce type de formulaire ?',
        loadComponent: () => import('@features/guide/pages/guide-page').then((m) => m.GuidePage),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
