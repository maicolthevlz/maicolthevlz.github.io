import { Routes, UrlSegment } from '@angular/router';

import { findApp } from './data/catalog';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomePage),
  },
  {
    path: 'apps/:slug',
    canMatch: [(_route: unknown, segments: UrlSegment[]) => !!findApp(segments[1]?.path)],
    loadComponent: () => import('./pages/app-detail/app-detail').then((m) => m.AppDetailPage),
  },
  {
    path: 'no-encontrado',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
  { path: '**', redirectTo: 'no-encontrado' },
];
