import { Routes } from '@angular/router';

export const inscriptionRoutes: Routes = [
  {
    path: '',
    title: 'Multi-step-form',
    loadComponent: () => import('./pages/inscription-page').then((m) => m.InscriptionPage),
  },
];
