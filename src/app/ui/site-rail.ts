import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PROFILE } from '../data/profile';
import { Icon } from './icon';

/** El riel de latón de arriba: marca y navegación. */
@Component({
  selector: 'app-site-rail',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="rail">
      <div class="rail__inner">
        <a class="mark" routerLink="/" aria-label="Inicio: Michael Steven Velásquez">
          <span class="mark__v" aria-hidden="true">V</span>
          <span class="mark__name">Michael Velásquez</span>
        </a>
        <nav aria-label="Secciones">
          <ul>
            <li><a routerLink="/" fragment="aplicaciones">Aplicaciones</a></li>
            <li><a routerLink="/" fragment="experiencia">Experiencia</a></li>
            <li class="wide-only"><a routerLink="/" fragment="tecnologias">Tecnologías</a></li>
            <li><a routerLink="/" fragment="sobre-mi">Sobre mí</a></li>
            <li><a routerLink="/" fragment="contacto">Contacto</a></li>
          </ul>
        </nav>
        <a class="cv" [href]="cv" download><app-icon name="download" /> Hoja de vida</a>
      </div>
    </header>
  `,
  styles: `
    .rail {
      position: sticky;
      top: 0;
      z-index: 50;
      height: var(--rail-h);
      background: rgba(15, 26, 22, 0.82);
      backdrop-filter: blur(10px) saturate(1.2);
      -webkit-backdrop-filter: blur(10px) saturate(1.2);
      /* El riel: una barra de latón con su brillo. */
      border-bottom: 2px solid var(--brass);
      box-shadow:
        0 1px 0 rgba(255, 238, 190, 0.35),
        0 8px 20px -12px rgba(0, 0, 0, 0.7);
      view-transition-name: rail;
    }
    .rail__inner {
      width: var(--page);
      height: 100%;
      margin-inline: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .mark {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      text-decoration: none;
      font-weight: 650;
      white-space: nowrap;
    }
    .mark__v {
      display: grid;
      place-items: center;
      width: 1.9rem;
      height: 1.9rem;
      border-radius: 50%;
      font-size: 1rem;
      font-weight: 800;
      color: var(--brass-ink);
      background: radial-gradient(circle at 35% 30%, var(--brass-hi), var(--brass) 55%, var(--brass-lo));
      box-shadow:
        inset 0 1px 0 rgba(255, 250, 230, 0.7),
        0 2px 6px rgba(0, 0, 0, 0.5);
    }
    ul {
      display: flex;
      gap: clamp(0.25rem, 1.6vw, 1.75rem);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    nav a {
      display: inline-block;
      white-space: nowrap;
      padding: 0.5rem 0.25rem;
      text-decoration: none;
      color: var(--on-felt-2);
      font-weight: 550;
      transition: color 0.2s var(--ease-out);
    }
    nav a:hover {
      color: var(--brass-hi);
    }
    nav {
      margin-left: auto;
    }
    .cv {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.45rem 0.8rem;
      border-radius: 8px;
      border: 1px solid rgba(201, 164, 92, 0.6);
      color: var(--brass-hi);
      font-weight: 600;
      font-size: 0.92rem;
      text-decoration: none;
      white-space: nowrap;
      transition:
        background-color 0.2s var(--ease-out),
        border-color 0.2s var(--ease-out);
    }
    .cv:hover {
      border-color: var(--brass-hi);
      background: rgba(201, 164, 92, 0.12);
    }
    @media (max-width: 1080px) {
      .wide-only {
        display: none;
      }
    }
    @media (max-width: 900px) {
      .cv {
        display: none;
      }
    }
    @media (max-width: 720px) {
      .mark__name {
        display: none;
      }
      nav a {
        font-size: 0.9rem;
      }
    }
    @media (max-width: 420px) {
      ul {
        gap: 0;
      }
      nav a {
        font-size: 0.8rem;
        padding-inline: 0.28rem;
      }
    }
  `,
})
export class SiteRail {
  protected readonly cv = PROFILE.cv;
}
