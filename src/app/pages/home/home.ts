import {
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { APPS, AppStatus, FEATURED, Platform, STATUS_HINT, STATUS_LABEL, findApp } from '../../data/catalog';
import { ABOUT, EDUCATION, EXPERIENCE, PROFILE, TECH_GROUPS } from '../../data/profile';
import { Seo } from '../../seo';
import { CatalogFilter, PlatformFilter, StatusFilter, countBy } from '../../state/catalog-filter';
import { AppPiece } from '../../ui/app-piece';
import { FeaturedApp } from '../../ui/featured-app';
import { Icon } from '../../ui/icon';
import { TechLogo } from '../../ui/tech-logo';

const PLATFORM_OPTIONS: { value: PlatformFilter; label: string }[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'android', label: 'Android' },
  { value: 'web', label: 'Web' },
];

const STATUS_ORDER: AppStatus[] = ['disponible', 'beta', 'desarrollo', 'prototipo'];

@Component({
  selector: 'app-home',
  imports: [AppPiece, FeaturedApp, Icon, TechLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  private readonly document = inject(DOCUMENT);
  private readonly location = inject(Location);
  private readonly appRef = inject(ApplicationRef);
  protected readonly filter = inject(CatalogFilter);

  protected readonly profile = PROFILE;
  protected readonly experience = EXPERIENCE;
  protected readonly education = EDUCATION;
  protected readonly techGroups = TECH_GROUPS;
  protected readonly about = ABOUT;
  protected readonly total = APPS.length;
  protected readonly statusLabel = STATUS_LABEL;
  protected readonly featured = FEATURED.map((f) => ({ ...f, app: findApp(f.slug)! }));

  private readonly platformCount = countBy<Platform>(['android', 'web'], (a) => a.platforms);
  private readonly statusCount = countBy<AppStatus>(STATUS_ORDER, (a) => [a.status]);

  protected readonly platformOptions = PLATFORM_OPTIONS.map((o) => ({
    ...o,
    count: o.value === 'todas' ? APPS.length : this.platformCount[o.value],
  }));
  /** Solo los estados que de verdad tiene alguna app: no hay filtro «Disponible» vacío. */
  protected readonly statusOptions: { value: StatusFilter; label: string; count: number }[] = [
    { value: 'todos', label: 'Todos', count: APPS.length },
    ...STATUS_ORDER.filter((s) => this.statusCount[s] > 0).map((s) => ({
      value: s as StatusFilter,
      label: STATUS_LABEL[s],
      count: this.statusCount[s],
    })),
  ];
  /** La leyenda de estados, una sola vez y solo con los que aparecen. */
  protected readonly legend = STATUS_ORDER.filter((s) => this.statusCount[s] > 0).map((s) => ({
    status: s,
    label: STATUS_LABEL[s],
    hint: STATUS_HINT[s],
  }));

  protected readonly apps = this.filter.apps;
  protected readonly resultText = computed(() => {
    const n = this.apps().length;
    if (!this.filter.active()) return `${n} aplicaciones`;
    return n === 1 ? '1 aplicación con estos filtros' : `${n} aplicaciones con estos filtros`;
  });
  protected readonly copied = signal(false);

  constructor() {
    inject(Seo).set({
      title: 'Michael Steven Velásquez · Desarrollador de software',
      description:
        'Desarrollador de software en Medellín. Experiencia en proyectos empresariales del Grupo EPM y 14 aplicaciones propias para web y Android bajo la marca Voran, con su código y su APK.',
      path: '/',
    });
    // Los filtros salen de la URL después de hidratar: la página prerenderizada muestra todo.
    const route = inject(ActivatedRoute);
    afterNextRender(() => {
      this.filter.fromParams(route.snapshot.queryParamMap);
      // Al volver de una ficha, llevar la vista a la app de la que se vino, ya con los filtros puestos.
      const fragment = route.snapshot.fragment;
      if (fragment?.startsWith('app-')) {
        this.appRef.tick();
        requestAnimationFrame(() =>
          this.document.getElementById(fragment)?.scrollIntoView({ block: 'center', behavior: 'instant' }),
        );
      }
    });
  }

  protected setPlatform(value: PlatformFilter): void {
    this.apply(() => this.filter.platform.set(value));
  }

  protected setStatus(value: StatusFilter): void {
    this.apply(() => this.filter.status.set(value));
  }

  protected resetFilters(): void {
    this.apply(() => this.filter.reset());
  }

  /** Cambia el filtro con una transición de vista (los iconos se reacomodan) y lo deja en la URL. */
  private apply(change: () => void): void {
    const doc = this.document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const run = () => {
      change();
      this.appRef.tick();
      // La URL se actualiza después del cambio (la transición corre el callback más tarde).
      this.location.replaceState('/', new URLSearchParams(this.filter.queryParams()).toString());
    };
    if (doc.startViewTransition && !reduce) doc.startViewTransition(run);
    else run();
  }

  protected async copyEmail(): Promise<void> {
    const clipboard = this.document.defaultView?.navigator.clipboard;
    if (!clipboard) return;
    try {
      await clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2400);
    } catch {
      this.copied.set(false);
    }
  }
}
