import { Injectable, computed, signal } from '@angular/core';

import { APPS, AppStatus, CatalogApp, Platform } from '../data/catalog';

export type PlatformFilter = Platform | 'todas';
export type StatusFilter = AppStatus | 'todos';

const PLATFORMS: PlatformFilter[] = ['todas', 'android', 'web'];
const STATUSES: StatusFilter[] = ['todos', 'disponible', 'beta', 'desarrollo', 'prototipo'];

/**
 * Los filtros del catálogo viven aquí (y en la URL), así la ficha de una app
 * puede volver a la vitrina con los mismos filtros puestos.
 */
@Injectable({ providedIn: 'root' })
export class CatalogFilter {
  readonly platform = signal<PlatformFilter>('todas');
  readonly status = signal<StatusFilter>('todos');

  readonly apps = computed<CatalogApp[]>(() => {
    const p = this.platform();
    const s = this.status();
    return APPS.filter((a) => (p === 'todas' || a.platforms.includes(p)) && (s === 'todos' || a.status === s));
  });

  /** Para routerLink [queryParams]: solo lo que no es el valor por defecto. */
  readonly queryParams = computed<Record<string, string>>(() => {
    const q: Record<string, string> = {};
    if (this.platform() !== 'todas') q['plataforma'] = this.platform();
    if (this.status() !== 'todos') q['estado'] = this.status();
    return q;
  });

  readonly active = computed(() => this.platform() !== 'todas' || this.status() !== 'todos');

  fromParams(params: { get(name: string): string | null }): void {
    const p = params.get('plataforma') as PlatformFilter | null;
    const s = params.get('estado') as StatusFilter | null;
    this.platform.set(p && PLATFORMS.includes(p) ? p : 'todas');
    this.status.set(s && STATUSES.includes(s) ? s : 'todos');
  }

  reset(): void {
    this.platform.set('todas');
    this.status.set('todos');
  }
}

/** Cuántas apps hay de cada valor, para mostrarlo en cada filtro y apagar los que no tienen ninguna. */
export function countBy<T extends string>(values: T[], pick: (a: CatalogApp) => T[]): Record<T, number> {
  const out = Object.fromEntries(values.map((v) => [v, 0])) as Record<T, number>;
  for (const app of APPS) for (const v of pick(app)) if (v in out) out[v]++;
  return out;
}
