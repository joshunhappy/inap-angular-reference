import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, skip } from 'rxjs';
import { findSection } from './core/navigation';
import { MenuDialog } from './layout/menu-dialog';
import { SearchDialog } from './layout/search-dialog';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';
import { SiteNav } from './layout/site-nav';

@Component({
  selector: 'inap-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SiteHeader, SiteNav, SiteFooter, MenuDialog, SearchDialog],
  templateUrl: './app.html',
  host: { class: 'flex min-h-dvh flex-col', '(document:keydown)': 'onShortcut($event)', '(document:click)': 'onHashLink($event)' },
})
export class App {
  private readonly router = inject(Router);
  private readonly doc = inject(DOCUMENT);
  private readonly search = viewChild(SearchDialog);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** Sección actual, para la barra lateral. */
  protected readonly section = computed(() => {
    const slug = this.url().split(/[/?#]/)[1];
    return findSection(slug);
  });

  /** Vistas a pantalla completa (/vista/…): sin encabezado, barra lateral ni pie del sitio. */
  protected readonly bare = computed(() => this.url().startsWith('/vista/'));

  protected readonly shortcut = signal('Ctrl K');

  constructor() {
    // Al cambiar de ruta, el foco pasa a <main> (no en la primera carga).
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd), skip(1), takeUntilDestroyed())
      .subscribe(() =>
        setTimeout(() => this.doc.getElementById('contenido')?.focus({ preventScroll: true })),
      );

    afterNextRender(() => {
      if (/Mac|iPhone|iPad/.test(navigator.platform)) this.shortcut.set('⌘ K');
    });
  }

  /**
   * Con <base href="/">, un enlace «#id» iría al inicio del sitio. Se queda en la página:
   * desplaza hasta el destino, lo enfoca y actualiza el fragmento de la URL.
   * Los ejemplos (inap-example) manejan sus propios enlaces y cancelan el evento antes.
   */
  protected onHashLink(e: MouseEvent): void {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    const id = link?.getAttribute('href')?.slice(1);
    if (!link || !id) return;
    const target = this.doc.getElementById(decodeURIComponent(id));
    if (!target) return;
    e.preventDefault();
    if (!target.matches('a[href], button, input, select, textarea, [tabindex]')) target.setAttribute('tabindex', '-1');
    target.scrollIntoView();
    target.focus({ preventScroll: true });
    history.replaceState(history.state, '', location.pathname + location.search + '#' + id);
  }

  protected onShortcut(e: KeyboardEvent): void {
    const target = e.target instanceof Element ? e.target : null;
    const typing = !!target?.closest('input, textarea, select, [contenteditable="true"]');
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
      e.preventDefault();
      this.search()?.open();
    }
  }
}
