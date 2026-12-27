import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CatalogApp, iconPath, platformsText, shotPath } from '../data/catalog';
import { Icon } from './icon';
import { StatusLamp } from './status-lamp';

/**
 * Una app destacada: su propia vitrina pequeña, iluminada con el color de la app,
 * con una captura real que asoma desde abajo. Toda la tarjeta lleva a la ficha.
 */
@Component({
  selector: 'app-featured',
  imports: [RouterLink, Icon, StatusLamp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--accent]': 'app().accent',
    '[class.lead]': 'lead()',
    '[class.wide]': 'wide()',
  },
  template: `
    <article class="feat">
      <div class="text">
        <img class="icon" [src]="icon()" alt="" width="192" height="192" decoding="async" />
        <h3>
          <a [routerLink]="['/apps', app().slug]" class="stretch">{{ app().name }}</a>
        </h3>
        <p class="pitch">{{ pitch() }}</p>
        @if (lead()) {
          <ul class="points" role="list">
            @for (f of app().features.slice(0, 3); track f) {
              <li>{{ f }}</li>
            }
          </ul>
        }
        <p class="meta">
          <span>{{ platforms() }}</span>
          <app-status-lamp [status]="app().status" />
        </p>
        <span class="more" aria-hidden="true">Ver la app <app-icon name="chevron-right" /></span>
      </div>
      <div class="shot" aria-hidden="true">
        <img
          [src]="shotSrc()"
          alt=""
          [width]="shot().width"
          [height]="shot().height"
          [attr.loading]="lead() ? null : 'lazy'"
          [attr.fetchpriority]="lead() ? 'high' : null"
          decoding="async"
        />
      </div>
    </article>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }
    .feat {
      position: relative;
      isolation: isolate;
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
      gap: 1rem;
      height: 100%;
      min-height: 15.5rem;
      padding: clamp(1.1rem, 2.4vw, 1.6rem) clamp(1.1rem, 2.4vw, 1.6rem) 0;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(201, 164, 92, 0.55);
      /* El fondo de la vitrina, iluminado con el color de la app. */
      background:
        radial-gradient(70% 90% at 78% 100%, color-mix(in srgb, var(--accent) 34%, transparent), transparent 70%),
        radial-gradient(60% 50% at 20% 0%, rgba(255, 236, 190, 0.1), transparent 70%),
        linear-gradient(180deg, rgba(10, 20, 16, 0.7), rgba(10, 20, 16, 0.45));
      box-shadow:
        inset 0 1px 0 rgba(255, 238, 190, 0.18),
        0 22px 36px -24px rgba(0, 0, 0, 0.9);
      transition:
        translate 0.45s var(--ease-out),
        box-shadow 0.45s var(--ease-out),
        border-color 0.45s var(--ease-out);
    }
    /* Reflejo del vidrio. */
    .feat::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background: linear-gradient(112deg, transparent 40%, rgba(255, 255, 255, 0.05) 47%, transparent 54%);
    }
    .text {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
      padding-bottom: clamp(1.1rem, 2.4vw, 1.6rem);
    }
    .icon {
      width: 3.5rem;
      height: 3.5rem;
      border-radius: 23%;
      box-shadow: 0 8px 16px -8px rgba(0, 0, 0, 0.8);
    }
    h3 {
      margin-top: 0.25rem;
      font-size: clamp(1.35rem, 2.2vw, 1.7rem);
      font-weight: 720;
      font-stretch: 92%;
      letter-spacing: -0.015em;
    }
    .stretch {
      text-decoration: none;
      color: var(--on-felt);
    }
    /* Toda la tarjeta es clicable; el enlace sigue siendo el nombre. */
    .stretch::after {
      content: '';
      position: absolute;
      inset: -40rem;
      z-index: 3;
    }
    .stretch:focus-visible {
      outline: none;
    }
    .feat:has(.stretch:focus-visible) {
      outline: 2px solid var(--brass-hi);
      outline-offset: 3px;
    }
    .pitch {
      color: var(--on-felt-2);
      font-size: 0.98rem;
      line-height: 1.5;
      max-width: 34ch;
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem 0.9rem;
      font-size: 0.88rem;
      color: var(--on-felt-2);
    }
    .meta app-status-lamp {
      color: var(--on-felt);
    }
    .more {
      margin-top: auto;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding-top: 0.5rem;
      color: var(--brass-hi);
      font-weight: 650;
      font-size: 0.95rem;
    }
    .more app-icon {
      transition: translate 0.3s var(--ease-out);
    }
    /* La captura no decide la altura de la tarjeta: la decide el texto. */
    .shot {
      position: relative;
      height: 100%;
      min-height: 12rem;
      overflow: hidden;
      /* La captura asoma desde abajo y se funde con el fondo. */
      mask-image: linear-gradient(180deg, #000 78%, transparent);
    }
    .shot img {
      position: absolute;
      top: 0;
      left: 50%;
      translate: -50% 0;
      width: 100%;
      max-width: 15rem;
      height: auto;
      border-radius: 12px 12px 0 0;
      box-shadow:
        0 0 0 1px rgba(233, 236, 228, 0.16),
        0 -10px 30px -12px rgba(0, 0, 0, 0.6);
      transition: top 0.5s var(--ease-out);
    }
    /* Juego en horizontal: la captura ocupa todo el ancho, abajo. */
    :host(.wide) .feat {
      grid-template-columns: 1fr;
      grid-template-rows: auto minmax(7rem, 1fr);
    }
    :host(.wide) .text {
      padding-bottom: 0;
    }
    :host(.wide) .shot {
      min-height: 9rem;
    }
    :host(.wide) .shot img {
      max-width: none;
      width: 100%;
      border-radius: 10px 10px 0 0;
    }
    /* La destacada principal ocupa toda la fila: texto a la izquierda, captura grande a la derecha. */
    :host(.lead) .feat {
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
      min-height: 24rem;
    }
    .points {
      display: grid;
      gap: 0.35rem;
      margin: 0.35rem 0 0.25rem;
      padding: 0;
      list-style: none;
      max-width: 52ch;
      font-size: 0.93rem;
      color: var(--on-felt);
    }
    .points li {
      position: relative;
      padding-left: 1.1rem;
    }
    .points li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.55em;
      width: 0.4rem;
      height: 0.4rem;
      rotate: 45deg;
      background: var(--brass);
    }
    :host(.lead) .icon {
      width: 4.25rem;
      height: 4.25rem;
    }
    :host(.lead) h3 {
      font-size: clamp(1.8rem, 3.2vw, 2.5rem);
    }
    :host(.lead) .pitch {
      font-size: 1.06rem;
    }
    :host(.lead) .shot img {
      max-width: 19rem;
    }
    @media (hover: hover) {
      .feat:hover {
        translate: 0 -4px;
        border-color: var(--brass);
        box-shadow:
          inset 0 1px 0 rgba(255, 238, 190, 0.22),
          0 30px 44px -26px rgba(0, 0, 0, 0.95);
      }
      .feat:hover .shot img {
        top: -8px;
      }
      .feat:hover .more app-icon {
        translate: 3px 0;
      }
    }
    @media (max-width: 760px) {
      .points {
        display: none;
      }
    }
    @media (max-width: 560px) {
      .feat,
      :host(.lead) .feat {
        grid-template-columns: minmax(0, 1fr) minmax(0, 0.75fr);
      }
      :host(.wide) .feat,
      :host(.lead) .feat {
        grid-template-columns: 1fr;
      }
      :host(.lead) .feat {
        grid-template-rows: auto 17rem;
      }
      :host(.lead) .text {
        padding-bottom: 0;
      }
      .pitch {
        font-size: 0.94rem;
      }
    }
  `,
})
export class FeaturedApp {
  readonly app = input.required<CatalogApp>();
  readonly pitch = input.required<string>();
  readonly shotIndex = input(0);
  readonly lead = input(false);

  protected readonly icon = computed(() => iconPath(this.app()));
  protected readonly shot = computed(() => this.app().screenshots[this.shotIndex()] ?? this.app().screenshots[0]);
  protected readonly shotSrc = computed(() => shotPath(this.app(), this.shot()));
  protected readonly wide = computed(() => this.shot().width > this.shot().height);
  protected readonly platforms = computed(() => platformsText(this.app()));
}
