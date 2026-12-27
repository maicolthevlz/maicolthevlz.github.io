import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { CatalogApp, shotPath } from '../data/catalog';
import { Icon } from './icon';
import { Lightbox } from './lightbox';

/** Las capturas reales, grandes, en una fila que se desliza. Cada una se abre a pantalla completa. Sin marcos de teléfono. */
@Component({
  selector: 'app-shot-carousel',
  imports: [Icon, Lightbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="carousel" role="region" aria-roledescription="carrusel" [attr.aria-label]="'Capturas de ' + app().name">
      <div class="track" #track tabindex="0" (keydown)="onKey($event)" (scroll)="onScroll()">
        @if (app().video; as v) {
          <figure class="shot shot--wide shot--video">
            <video [src]="v.src" [poster]="v.poster" controls preload="none" playsinline></video>
          </figure>
        }
        @for (shot of app().screenshots; track shot.file; let i = $index) {
          <figure
            class="shot"
            [class.shot--wide]="shot.width > shot.height"
            role="group"
            aria-roledescription="captura"
            [attr.aria-label]="i + 1 + ' de ' + count()"
          >
            <button type="button" class="zoom" (click)="box.open(i)" [attr.aria-label]="'Ampliar: ' + shot.alt">
              <img
                [src]="src(shot)"
                [alt]="shot.alt"
                [width]="shot.width"
                [height]="shot.height"
                [attr.loading]="i < 2 ? null : 'lazy'"
                [attr.fetchpriority]="i === 0 ? 'high' : null"
                decoding="async"
              />
              <span class="zoom__hint" aria-hidden="true"><app-icon name="expand" /></span>
            </button>
          </figure>
        }
      </div>
      @if (count() > 1) {
        <div class="controls">
          <button type="button" class="nav" (click)="step(-1)" [disabled]="current() === 0" aria-label="Captura anterior">
            <app-icon name="chevron-left" />
          </button>
          <span class="counter mono" aria-live="polite">{{ current() + 1 }} / {{ count() }}</span>
          <button
            type="button"
            class="nav"
            (click)="step(1)"
            [disabled]="current() === count() - 1"
            aria-label="Captura siguiente"
          >
            <app-icon name="chevron-right" />
          </button>
        </div>
      }
    </div>
    <app-lightbox #box [app]="app()" />
  `,
  styles: `
    :host {
      display: block;
      --shot-h: clamp(440px, 72vh, 720px);
    }
    .track {
      position: relative;
      display: flex;
      gap: clamp(0.75rem, 2vw, 1.25rem);
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      --edge: max(var(--gutter), calc((100% - 1240px) / 2));
      scroll-padding-inline: var(--edge);
      padding: 0.5rem var(--edge) 1.5rem;
      overscroll-behavior-x: contain;
      scrollbar-width: thin;
    }
    .track:focus-visible {
      outline-offset: -2px;
      border-radius: 12px;
    }
    .shot {
      flex: none;
      margin: 0;
      scroll-snap-align: start;
      height: var(--shot-h);
    }
    .zoom {
      position: relative;
      display: block;
      height: 100%;
      padding: 0;
      border: 0;
      background: none;
      border-radius: 14px;
      cursor: zoom-in;
    }
    .zoom__hint {
      position: absolute;
      right: 0.75rem;
      bottom: 0.75rem;
      display: grid;
      place-items: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      color: var(--on-felt);
      background: rgba(15, 26, 22, 0.78);
      opacity: 0;
      translate: 0 4px;
      transition:
        opacity 0.25s var(--ease-out),
        translate 0.25s var(--ease-out);
    }
    .zoom:hover .zoom__hint,
    .zoom:focus-visible .zoom__hint {
      opacity: 1;
      translate: 0 0;
    }
    .shot img,
    .shot video {
      height: 100%;
      width: auto;
      max-width: none;
      border-radius: 14px;
      background: var(--felt-deep);
      box-shadow:
        0 0 0 1px rgba(233, 236, 228, 0.14),
        0 22px 36px -20px rgba(0, 0, 0, 0.9),
        0 4px 10px rgba(0, 0, 0, 0.35);
    }
    .shot--wide {
      height: auto;
      align-self: center;
    }
    .shot--wide .zoom {
      height: auto;
    }
    .shot--wide img,
    .shot--wide video {
      height: auto;
      width: min(1040px, 86vw);
      max-height: var(--shot-h);
      object-fit: contain;
    }
    .controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }
    .nav {
      display: grid;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      border-radius: 50%;
      border: 0;
      color: var(--brass-ink);
      background: radial-gradient(circle at 35% 30%, var(--brass-hi), var(--brass) 55%, var(--brass-lo));
      box-shadow:
        inset 0 1px 0 rgba(255, 250, 230, 0.7),
        0 4px 10px -4px rgba(0, 0, 0, 0.6);
      cursor: pointer;
      transition:
        transform 0.2s var(--ease-out),
        opacity 0.2s var(--ease-out);
    }
    .nav:hover:not(:disabled) {
      transform: translateY(-1px);
    }
    .nav:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .counter {
      min-width: 3.5rem;
      text-align: center;
      color: var(--on-felt-2);
      font-size: 0.9rem;
    }
    @media (max-width: 640px) {
      :host {
        --shot-h: clamp(380px, 66vh, 560px);
      }
    }
  `,
})
export class ShotCarousel {
  readonly app = input.required<CatalogApp>();

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  protected readonly current = signal(0);
  protected readonly count = computed(() => this.app().screenshots.length);
  private frame = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this.frame);
    });
  }

  protected src(shot: CatalogApp['screenshots'][number]): string {
    return shotPath(this.app(), shot);
  }

  protected step(delta: number): void {
    const next = Math.min(this.count() - 1, Math.max(0, this.current() + delta));
    const el = this.track().nativeElement;
    const target = el.children[next] as HTMLElement | undefined;
    if (!target) return;
    const reduce = el.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target.offsetLeft - this.paddingLeft(el), behavior: reduce ? 'auto' : 'smooth' });
    this.current.set(next);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.step(-1);
    }
  }

  protected onScroll(): void {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      const el = this.track().nativeElement;
      const left = el.scrollLeft + this.paddingLeft(el);
      let best = 0;
      let bestDist = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const d = Math.abs((child as HTMLElement).offsetLeft - left);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = this.count() - 1;
      this.current.set(best);
    });
  }

  private paddingLeft(el: HTMLElement): number {
    return parseFloat(el.ownerDocument.defaultView?.getComputedStyle(el).paddingLeft ?? '0') || 0;
  }
}
