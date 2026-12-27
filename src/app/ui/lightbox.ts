import { ChangeDetectionStrategy, Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';

import { CatalogApp, shotPath } from '../data/catalog';
import { Icon } from './icon';

/**
 * Captura a pantalla completa. Usa <dialog> nativo: atrapa el foco, Escape cierra
 * y el foco vuelve solo a la miniatura que lo abrió. Flechas y deslizar cambian de captura.
 */
@Component({
  selector: 'app-lightbox',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog
      #dialog
      class="box"
      [attr.aria-label]="'Capturas de ' + app().name"
      (keydown)="onKey($event)"
      (click)="onBackdrop($event)"
      (close)="isOpen.set(false)"
    >
      @if (isOpen()) {
        @let shot = current();
        <figure class="frame" (pointerdown)="onDown($event)" (pointerup)="onUp($event)">
          <img [src]="src(shot)" [alt]="shot.alt" [width]="shot.width" [height]="shot.height" decoding="async" />
          <figcaption>
            <span>{{ shot.alt }}</span>
            <span class="mono" aria-live="polite">{{ index() + 1 }} / {{ count() }}</span>
          </figcaption>
        </figure>
        <button type="button" class="ctl ctl--close" (click)="close()" aria-label="Cerrar">
          <app-icon name="close" />
        </button>
        @if (count() > 1) {
          <button type="button" class="ctl ctl--prev" (click)="go(-1)" aria-label="Captura anterior">
            <app-icon name="chevron-left" />
          </button>
          <button type="button" class="ctl ctl--next" (click)="go(1)" aria-label="Captura siguiente">
            <app-icon name="chevron-right" />
          </button>
        }
      }
    </dialog>
  `,
  styles: `
    .box {
      width: 100vw;
      height: 100dvh;
      max-width: none;
      max-height: none;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--on-felt);
      overflow: hidden;
    }
    .box::backdrop {
      background: rgba(8, 14, 11, 0.92);
    }
    .box[open] {
      display: grid;
      place-items: center;
      animation: in 0.28s var(--ease-out);
    }
    @keyframes in {
      from {
        opacity: 0;
        scale: 0.98;
      }
    }
    .frame {
      margin: 0;
      display: grid;
      justify-items: center;
      gap: 0.75rem;
      padding: 3.5rem 4.5rem 1.25rem;
      touch-action: pan-y;
      user-select: none;
    }
    .frame img {
      max-width: min(92vw, 1400px);
      max-height: calc(100dvh - 8.5rem);
      width: auto;
      height: auto;
      border-radius: 12px;
      box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.9);
    }
    figcaption {
      display: flex;
      gap: 1rem;
      align-items: baseline;
      color: var(--on-felt-2);
      font-size: 0.95rem;
    }
    .ctl {
      position: fixed;
      display: grid;
      place-items: center;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      border: 1px solid rgba(233, 236, 228, 0.35);
      background: rgba(15, 26, 22, 0.75);
      color: var(--on-felt);
      cursor: pointer;
      transition:
        border-color 0.2s var(--ease-out),
        background-color 0.2s var(--ease-out);
    }
    .ctl:hover {
      border-color: var(--brass);
      background: rgba(15, 26, 22, 0.95);
    }
    .ctl app-icon {
      width: 1.3rem;
      height: 1.3rem;
    }
    .ctl--close {
      top: 1rem;
      right: 1rem;
    }
    .ctl--prev,
    .ctl--next {
      top: 50%;
      translate: 0 -50%;
    }
    .ctl--prev {
      left: 1rem;
    }
    .ctl--next {
      right: 1rem;
    }
    @media (max-width: 640px) {
      .frame {
        padding: 3.75rem 0.75rem 5rem;
      }
      .frame img {
        max-width: 96vw;
        max-height: calc(100dvh - 10rem);
      }
      .ctl--prev,
      .ctl--next {
        top: auto;
        bottom: 1rem;
        translate: none;
      }
      .ctl--prev {
        left: calc(50% - 3.5rem);
      }
      .ctl--next {
        right: calc(50% - 3.5rem);
      }
    }
  `,
})
export class Lightbox {
  readonly app = input.required<CatalogApp>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);
  protected readonly count = computed(() => this.app().screenshots.length);
  protected readonly current = computed(() => this.app().screenshots[this.index()]);
  private downX = 0;

  open(i: number): void {
    this.index.set(i);
    this.isOpen.set(true);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected go(delta: number): void {
    const n = this.count();
    this.index.set((this.index() + delta + n) % n);
  }

  protected src(shot: CatalogApp['screenshots'][number]): string {
    return shotPath(this.app(), shot);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.go(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.go(-1);
    }
  }

  /** Un clic en el fondo oscuro (fuera de la captura y de los botones) cierra. */
  protected onBackdrop(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target === this.dialog().nativeElement || target.classList.contains('frame')) this.close();
  }

  protected onDown(event: PointerEvent): void {
    this.downX = event.clientX;
  }

  protected onUp(event: PointerEvent): void {
    const dx = event.clientX - this.downX;
    if (Math.abs(dx) > 50 && this.count() > 1) this.go(dx < 0 ? 1 : -1);
  }
}
