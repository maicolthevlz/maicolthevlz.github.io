import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SiteFooter } from './ui/site-footer';
import { SiteRail } from './ui/site-rail';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteRail, SiteFooter],
  template: `
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <app-site-rail />
    <main id="contenido" tabindex="-1">
      <router-outlet />
    </main>
    <app-site-footer />
  `,
  styles: `
    main {
      display: block;
      outline: none;
    }
  `,
})
export class App {}
