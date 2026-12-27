import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type IconName =
  | 'arrow-left'
  | 'download'
  | 'code'
  | 'chevron-left'
  | 'chevron-right'
  | 'mail'
  | 'copy'
  | 'check'
  | 'external'
  | 'share'
  | 'close'
  | 'expand'
  | 'file'
  | 'pin';

const PATHS: Record<IconName, string> = {
  'arrow-left': 'M19 12H5m6-6-6 6 6 6',
  download: 'M12 4v11m-5-5 5 5 5-5M5 19h14',
  code: 'M8 8l-4 4 4 4m8-8 4 4-4 4M13.5 5l-3 14',
  'chevron-left': 'M15 6l-6 6 6 6',
  'chevron-right': 'M9 6l6 6-6 6',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  external: 'M14 5h5v5m0-5-8 8M18 14v5H5V6h5',
  share: 'M12 15V4m-4 4 4-4 4 4M6 12v7h12v-7',
  close: 'M6 6l12 12M18 6 6 18',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  file: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  pin: 'M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
};

/** Iconos de trazo único, mismo grosor en todo el sitio. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path [attr.d]="d()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      width: 1.1rem;
      height: 1.1rem;
      flex: none;
    }
    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly d = computed(() => PATHS[this.name()]);
}
