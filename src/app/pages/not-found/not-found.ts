import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Seo } from '../../seo';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="empty" aria-labelledby="nf-title">
      <div class="plaque">
        <span class="screw screw--tl" aria-hidden="true"></span>
        <span class="screw screw--tr" aria-hidden="true"></span>
        <span class="screw screw--bl" aria-hidden="true"></span>
        <span class="screw screw--br" aria-hidden="true"></span>
        <h1 id="nf-title">Este estante está vacío</h1>
        <p>La página que buscas no existe o cambió de lugar.</p>
      </div>
      <a class="brass-button" routerLink="/" fragment="aplicaciones">Volver a la vitrina</a>
    </section>
  `,
  styles: `
    .empty {
      width: var(--page);
      margin: clamp(3rem, 10vw, 6rem) auto 0;
      display: grid;
      justify-items: start;
      gap: 1.5rem;
    }
    .plaque {
      max-width: 40rem;
    }
    h1 {
      font-size: clamp(1.8rem, 5vw, 3rem);
    }
    p {
      margin-top: 0.6rem;
      font-weight: 600;
    }
  `,
})
export class NotFoundPage {
  constructor() {
    inject(Seo).set({
      title: 'Página no encontrada · Michael Steven Velásquez',
      description: 'Esta página no existe. Vuelve a la vitrina de apps de Michael Steven Velásquez.',
      path: '/no-encontrado',
    });
  }
}
