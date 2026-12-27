import { ChangeDetectionStrategy, Component, DOCUMENT, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { APPS, STATUS_HINT, findApp, iconPath, platformsText } from '../../data/catalog';
import { PROFILE } from '../../data/profile';
import { Seo } from '../../seo';
import { CatalogFilter } from '../../state/catalog-filter';
import { Icon } from '../../ui/icon';
import { ShotCarousel } from '../../ui/shot-carousel';
import { StatusLamp } from '../../ui/status-lamp';
import { TechLogo } from '../../ui/tech-logo';

@Component({
  selector: 'app-detail',
  imports: [RouterLink, Icon, ShotCarousel, StatusLamp, TechLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app-detail.html',
  styleUrl: './app-detail.scss',
  host: { '[style.--accent]': 'app().accent' },
})
export class AppDetailPage {
  /** Viene de la ruta `apps/:slug`; la ruta solo acepta slugs del catálogo. */
  readonly slug = input.required<string>();

  private readonly document = inject(DOCUMENT);
  /** Para volver a la vitrina con los mismos filtros que había. */
  protected readonly filter = inject(CatalogFilter);
  protected readonly profile = PROFILE;

  protected readonly app = computed(() => findApp(this.slug())!);
  protected readonly icon = computed(() => iconPath(this.app()));
  protected readonly hint = computed(() => STATUS_HINT[this.app().status]);
  protected readonly platforms = computed(() => platformsText(this.app()));
  protected readonly others = computed(() => APPS.filter((a) => a.slug !== this.slug()));
  private readonly position = computed(() => APPS.findIndex((a) => a.slug === this.slug()));
  protected readonly prev = computed(() => APPS[(this.position() - 1 + APPS.length) % APPS.length]);
  protected readonly next = computed(() => APPS[(this.position() + 1) % APPS.length]);
  protected readonly iconPath = iconPath;
  protected readonly shared = signal(false);

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const app = this.app();
      seo.set({
        title: `${app.name} · ${app.category} · Michael Steven Velásquez`,
        description: `${app.tagline} ${platformsText(app)}. Capturas, código en GitHub y APK para probarla.`,
        path: `/apps/${app.slug}`,
        image: `apps/${app.slug}/icon.webp`,
      });
    });
  }

  /** Compartir el enlace directo: menú nativo si existe; si no, se copia. */
  protected async share(): Promise<void> {
    const app = this.app();
    const url = `${PROFILE.siteUrl}/apps/${app.slug}`;
    const nav = this.document.defaultView?.navigator;
    if (!nav) return;
    try {
      if (nav.share) {
        await nav.share({ title: `${app.name} · ${PROFILE.name}`, url });
        return;
      }
      await nav.clipboard.writeText(url);
      this.shared.set(true);
      setTimeout(() => this.shared.set(false), 2400);
    } catch {
      // Cancelado por la persona o sin permiso: no hay nada que mostrar.
    }
  }
}
