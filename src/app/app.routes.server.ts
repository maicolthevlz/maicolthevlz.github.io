import { RenderMode, ServerRoute } from '@angular/ssr';

import { APPS } from './data/catalog';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: 'apps/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => APPS.map((app) => ({ slug: app.slug })),
  },
  { path: 'no-encontrado', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
