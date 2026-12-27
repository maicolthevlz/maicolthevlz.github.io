import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { AppStatus, STATUS_LABEL } from '../data/catalog';

/**
 * Una sola lámpara para el estado, siempre en el mismo lugar:
 * encendida (beta o disponible), a media luz (en desarrollo) o apagada (prototipo).
 * La forma y el texto dicen lo mismo que el color.
 */
@Component({
  selector: 'app-status-lamp',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="lamp" [class]="'lamp--' + status()" aria-hidden="true"></span>
    <span class="label">{{ label() }}</span>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-family: var(--font-mono);
      font-size: 0.74rem;
      font-weight: 550;
      line-height: 1.2;
    }
    .lamp {
      position: relative;
      width: 0.7rem;
      height: 0.7rem;
      border-radius: 50%;
      flex: none;
      border: 1.5px solid #9a5f12;
    }
    .lamp--disponible {
      background: radial-gradient(circle at 40% 35%, #d9ffd0, #5ccf6a 60%, #2f8a3c);
      border-color: #2f7a36;
      box-shadow: 0 0 0 2px rgba(92, 207, 106, 0.22), 0 0 8px 1px rgba(120, 230, 130, 0.5);
    }
    .lamp--beta {
      background: radial-gradient(circle at 40% 35%, #ffe2a6, var(--lamp-on) 60%, #b86a10);
      box-shadow: 0 0 0 2px rgba(227, 154, 45, 0.22), 0 0 8px 1px var(--lamp-glow);
    }
    .lamp--desarrollo {
      background: linear-gradient(90deg, var(--lamp-on) 50%, transparent 50%);
    }
    .lamp--prototipo {
      background: transparent;
    }
  `,
})
export class StatusLamp {
  readonly status = input.required<AppStatus>();
  protected readonly label = computed(() => STATUS_LABEL[this.status()]);
}
