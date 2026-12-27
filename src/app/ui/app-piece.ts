import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CatalogApp, STATUS_LABEL, iconPath } from '../data/catalog';
import { StatusLamp } from './status-lamp';

/**
 * Una pieza de la vitrina: el icono iluminado sobre el estante
 * y su etiqueta de cartulina colgando de un hilo.
 */
@Component({
  selector: 'app-piece',
  imports: [RouterLink, StatusLamp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--tilt]': 'tilt()',
    '[style.--accent]': 'app().accent',
  },
  template: `
    <a class="piece" [id]="'app-' + app().slug" [routerLink]="['/apps', app().slug]" [attr.aria-label]="ariaLabel()">
      <span class="stage" aria-hidden="true">
        <img
          class="icon"
          [src]="icon()"
          [alt]="''"
          width="192"
          height="192"
          [attr.loading]="eager() ? null : 'lazy'"
          decoding="async"
          [style.view-transition-name]="'icon-' + app().slug"
        />
      </span>
      <span class="plank" aria-hidden="true"></span>
      <span class="tag">
        <span class="hole" aria-hidden="true"></span>
        <span class="name">{{ app().name }}</span>
        <span class="category">{{ app().category }}</span>
        <app-status-lamp class="status" [status]="app().status" />
      </span>
    </a>
  `,
  styles: `
    :host {
      display: block;
      --icon: 96px;
    }
    .piece {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-decoration: none;
      color: inherit;
      border-radius: 14px;
    }
    .piece:focus-visible {
      outline-offset: 6px;
    }
    /* El hueco del estante, con su foco de luz desde arriba. */
    .stage {
      position: relative;
      display: grid;
      place-items: end center;
      width: 100%;
      height: calc(var(--icon) + 2.4rem);
      padding-bottom: 0.35rem;
      background: radial-gradient(60% 75% at 50% 0%, rgba(255, 236, 190, 0.16), transparent 70%);
    }
    /* Al pasar el cursor, la luz toma el color de la app. */
    .stage::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(45% 60% at 50% 78%, color-mix(in srgb, var(--accent) 38%, transparent), transparent 72%);
      opacity: 0;
      transition: opacity 0.4s var(--ease-out);
    }
    /* Charco de luz bajo el objeto. */
    .stage::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 50%;
      width: calc(var(--icon) * 1.1);
      height: 12px;
      translate: -50% 0;
      background: radial-gradient(closest-side, rgba(0, 0, 0, 0.55), transparent);
      transition:
        opacity 0.35s var(--ease-out),
        scale 0.35s var(--ease-out);
    }
    .icon {
      position: relative;
      z-index: 1;
      width: var(--icon);
      height: var(--icon);
      border-radius: 23%;
      box-shadow:
        0 1px 0 rgba(255, 255, 255, 0.18) inset,
        0 10px 18px -8px rgba(0, 0, 0, 0.75),
        0 3px 6px rgba(0, 0, 0, 0.35);
      transition:
        translate 0.4s var(--ease-out),
        box-shadow 0.4s var(--ease-out);
    }
    /* El estante corre de pared a pared de la vitrina: cada pieza lo dibuja
       ancho y el vidrio lo recorta, así una fila incompleta no lo corta. */
    .plank {
      position: relative;
      display: block;
      width: 100%;
      height: 14px;
    }
    .plank::before {
      content: '';
      position: absolute;
      inset: 0 -100vw;
      /* Canto de latón sobre una tabla de nogal; la sombra cae sobre el fieltro. */
      background:
        linear-gradient(180deg, var(--brass-hi) 0 1px, var(--brass) 1px 3px, var(--brass-lo) 3px 4px, transparent 4px),
        linear-gradient(180deg, rgba(255, 220, 170, 0.12), transparent 40%, rgba(0, 0, 0, 0.35)),
        url('/material/madera.webp') 0 40% / 900px auto,
        #4a2f1c;
      box-shadow: 0 12px 16px -10px rgba(0, 0, 0, 0.8);
    }
    /* La etiqueta cuelga del estante por un hilo. */
    .tag {
      position: relative;
      display: grid;
      gap: 0.15rem;
      width: min(100% - 1rem, 9.5rem);
      margin-top: 1.1rem;
      padding: 1.15rem 0.8rem 0.75rem;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.35), transparent 35%),
        var(--card);
      color: var(--ink);
      border-radius: 4px 4px 6px 6px;
      box-shadow:
        0 1px 0 rgba(255, 255, 255, 0.6) inset,
        0 8px 14px -8px rgba(0, 0, 0, 0.7),
        0 2px 3px rgba(0, 0, 0, 0.25);
      transform-origin: 50% -1.1rem;
      rotate: var(--tilt, 0deg);
      transition: rotate 0.6s var(--ease-swing);
    }
    .tag::before {
      content: '';
      position: absolute;
      left: 50%;
      bottom: calc(100% - 0.55rem);
      width: 1px;
      height: 1.65rem;
      background: var(--thread);
      opacity: 0.85;
    }
    .hole {
      position: absolute;
      top: 0.4rem;
      left: 50%;
      width: 0.5rem;
      height: 0.5rem;
      translate: -50% 0;
      border-radius: 50%;
      background: var(--felt-edge);
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.6);
    }
    .name {
      font-size: 1.02rem;
      font-weight: 680;
      font-stretch: 92%;
      line-height: 1.15;
      letter-spacing: -0.01em;
    }
    .category {
      font-size: 0.8rem;
      color: var(--ink-2);
      line-height: 1.25;
    }
    .status {
      margin-top: 0.4rem;
      color: var(--ink);
      white-space: nowrap;
    }
    @media (hover: hover) {
      .piece:hover .icon,
      .piece:focus-visible .icon {
        translate: 0 -7px;
        box-shadow:
          0 1px 0 rgba(255, 255, 255, 0.18) inset,
          0 20px 26px -12px rgba(0, 0, 0, 0.8),
          0 4px 8px rgba(0, 0, 0, 0.3);
      }
      .piece:hover .stage::before,
      .piece:focus-visible .stage::before {
        opacity: 1;
      }
      .piece:hover .stage::after,
      .piece:focus-visible .stage::after {
        opacity: 0.6;
        scale: 0.85 1;
      }
      .piece:hover .tag,
      .piece:focus-visible .tag {
        rotate: calc(var(--tilt, 0deg) * -0.6);
      }
    }
    @media (max-width: 520px) {
      :host {
        --icon: 80px;
      }
      .tag {
        padding-inline: 0.6rem;
      }
    }
  `,
})
export class AppPiece {
  readonly app = input.required<CatalogApp>();
  readonly index = input(0);
  readonly eager = input(false);

  protected readonly icon = computed(() => iconPath(this.app()));
  protected readonly tilt = computed(() => `${[-2.5, 1.8, -1, 2.6, -1.8, 1.2, -2.2][this.index() % 7]}deg`);
  protected readonly ariaLabel = computed(() => {
    const a = this.app();
    return `${a.name}: ${a.category}, ${STATUS_LABEL[a.status].toLowerCase()}. Abrir ficha`;
  });
}
