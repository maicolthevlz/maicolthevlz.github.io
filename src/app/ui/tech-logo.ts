import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { TECH_ICONS } from '../data/tech-icons';

/** Logo de una tecnología (Simple Icons), en el color del texto. Sin logo, no ocupa espacio. */
@Component({
  selector: 'app-tech-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (path(); as d) {
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="d" /></svg>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }
    :host:empty {
      display: none;
    }
    svg {
      width: 1em;
      height: 1em;
      fill: currentColor;
    }
  `,
})
export class TechLogo {
  readonly name = input<string | undefined>();
  protected readonly path = computed(() => {
    const n = this.name();
    return n ? TECH_ICONS[n] : undefined;
  });
}
