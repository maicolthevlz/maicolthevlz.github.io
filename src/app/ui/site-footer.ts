import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PROFILE } from '../data/profile';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer>
      <div class="inner">
        <p>© 2026 {{ profile.name }} · Voran</p>
        <p>Hecho con Angular y TypeScript · <a [href]="sourceUrl" rel="noopener" target="_blank">código de este sitio</a></p>
      </div>
    </footer>
  `,
  styles: `
    footer {
      margin-top: clamp(4rem, 10vw, 7rem);
      border-top: 2px solid var(--brass);
      background: var(--felt-deep);
      color: var(--on-felt-2);
      font-size: 0.9rem;
    }
    .inner {
      width: var(--page);
      margin-inline: auto;
      padding-block: 1.5rem 2rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.5rem 2rem;
    }
    a:hover {
      color: var(--brass-hi);
    }
  `,
})
export class SiteFooter {
  protected readonly profile = PROFILE;
  protected readonly sourceUrl = `${PROFILE.github}/maicolthevlz.github.io`;
}
