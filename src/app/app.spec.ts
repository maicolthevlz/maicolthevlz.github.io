import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

import { App } from './app';
import { routes } from './app.routes';
import { APPS, FEATURED, findApp } from './data/catalog';
import { PROFILE } from './data/profile';
import { CatalogFilter } from './state/catalog-filter';
import { AppDetailPage } from './pages/app-detail/app-detail';
import { HomePage } from './pages/home/home';

const PUBLIC = resolve(process.cwd(), 'public');

describe('catálogo', () => {
  it('tiene las 14 apps, sin Stashly ni RONDO y sin slugs repetidos', () => {
    expect(APPS).toHaveLength(14);
    const slugs = APPS.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.some((s) => /stash|rondo/i.test(s))).toBe(false);
  });

  it('ninguna app figura como disponible: ninguna está publicada en una tienda', () => {
    expect(APPS.every((a) => ['beta', 'desarrollo', 'prototipo'].includes(a.status))).toBe(true);
  });

  it('cada app tiene plataformas, color propio y no muestra demos ni videos inventados', () => {
    for (const app of APPS) {
      expect(app.platforms.length).toBeGreaterThan(0);
      expect(app.accent).toMatch(/^#[0-9a-f]{6}$/i);
      expect(app.demoUrl).toBeUndefined();
      expect(app.video).toBeUndefined();
    }
  });

  it('las destacadas son tres, existen y Scriptoria va primero', () => {
    expect(FEATURED).toHaveLength(3);
    expect(FEATURED[0].slug).toBe('scriptoria');
    for (const f of FEATURED) expect(findApp(f.slug)?.screenshots[f.shot]).toBeDefined();
  });

  it('la hoja de vida que se descarga existe y LinkedIn no aparece sin URL', () => {
    expect(existsSync(resolve(PUBLIC, PROFILE.cv))).toBe(true);
    expect(PROFILE.linkedin).toBeNull();
  });

  it('cada app enlaza a su repo y a un APK de sus releases en GitHub', () => {
    for (const app of APPS) {
      expect(app.repo).toMatch(/^https:\/\/github\.com\/maicolthevlz\/[\w.-]+$/);
      expect(app.apk?.url.startsWith(`${app.repo}/releases/download/`)).toBe(true);
      expect(app.apk?.url.endsWith('.apk')).toBe(true);
    }
  });

  it('cada icono y cada captura existe en public/ y tiene texto alternativo', () => {
    for (const app of APPS) {
      expect(existsSync(resolve(PUBLIC, 'apps', app.slug, 'icon.webp'))).toBe(true);
      expect(app.screenshots.length).toBeGreaterThan(0);
      for (const shot of app.screenshots) {
        expect(existsSync(resolve(PUBLIC, 'apps', app.slug, shot.file))).toBe(true);
        expect(shot.alt.trim().length).toBeGreaterThan(5);
      }
    }
  });

  it('findApp solo reconoce slugs del catálogo', () => {
    expect(findApp('scriptoria')?.name).toBe('Scriptoria');
    expect(findApp('no-existe')).toBeUndefined();
    expect(findApp(undefined)).toBeUndefined();
  });
});

describe('páginas', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('la raíz monta el riel y el contenido', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('nav[aria-label="Secciones"]')).not.toBeNull();
    expect(el.querySelector('main#contenido')).not.toBeNull();
  });

  it('el inicio muestra la placa y una pieza por app, cada una enlazada a su ficha', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Michael Steven Velásquez');
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('app-piece a'));
    expect(links).toHaveLength(APPS.length);
    expect(links.map((a) => a.getAttribute('href'))).toContain('/apps/scriptoria');
    expect(el.querySelectorAll('app-featured')).toHaveLength(3);
    expect(el.textContent).toContain('Julius2Grow');
    expect(el.textContent).toContain('Julio – Diciembre 2026');
    expect(el.textContent).not.toMatch(/Claude|Codex/);
    expect(el.querySelector('a[href^="mailto:"]')).not.toBeNull();
    expect(el.querySelector(`a[href="${PROFILE.cv}"][download]`)).not.toBeNull();
  });

  it('los filtros de plataforma y estado reducen el catálogo y se reflejan en la URL', () => {
    const filter = TestBed.inject(CatalogFilter);
    filter.platform.set('web');
    expect(filter.apps().every((a) => a.platforms.includes('web'))).toBe(true);
    filter.status.set('prototipo');
    expect(filter.apps()).toHaveLength(0);
    expect(filter.queryParams()).toEqual({ plataforma: 'web', estado: 'prototipo' });
    filter.fromParams(new Map([['estado', 'beta'], ['plataforma', 'inventada']]) as never);
    expect(filter.platform()).toBe('todas');
    expect(filter.apps().every((a) => a.status === 'beta')).toBe(true);
    filter.reset();
    expect(filter.apps()).toHaveLength(APPS.length);
  });

  it('la ficha muestra capturas, descarga del APK y enlace al código', async () => {
    const fixture = TestBed.createComponent(AppDetailPage);
    fixture.componentRef.setInput('slug', 'popli');
    await fixture.whenStable();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const popli = findApp('popli')!;
    expect(el.querySelector('h1')?.textContent).toBe('Popli');
    expect(el.querySelectorAll('.shot img')).toHaveLength(popli.screenshots.length);
    expect(el.querySelector(`a[href="${popli.apk!.url}"]`)).not.toBeNull();
    expect(el.querySelector('video')).toBeNull();
    expect(el.textContent).not.toMatch(/depuración|\.apk/);
    expect(el.querySelector(`a[href="${popli.repo}"]`)).not.toBeNull();
    expect(el.querySelectorAll('.more li')).toHaveLength(APPS.length - 1);
  });
});
