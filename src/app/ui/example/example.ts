import { afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, input, linkedSignal, viewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { InapTheme, ThemeService } from '../../core/theme.service';
import { CodeBlock } from '../code-block/code-block';
import { initCarouselDemo } from './carousel-demo';

/**
 * Ejemplo vivo: la vista previa y el código salen del mismo texto HTML.
 * Cada ejemplo tiene su propio selector de tema (data-theme en el contenedor).
 */
@Component({
  selector: 'inap-example',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CodeBlock],
  host: { class: 'block' },
  template: `
    <figure class="flex flex-col">
      @if (title()) {
        <figcaption class="mb-3">
          <span class="font-semibold">{{ title() }}</span>
          @if (description()) {
            <span class="mt-1 block text-sm text-neutral-text">{{ description() }}</span>
          }
        </figcaption>
      }
      <div class="rounded-t-box border border-b-0 border-base-300">
        <div class="flex items-center justify-end gap-1 border-b border-base-300 px-3 py-1.5">
          <span class="me-auto text-xs font-semibold text-neutral-text">Vista previa</span>
          <div class="join" role="group" [attr.aria-label]="'Tema de la vista previa' + (title() ? ': ' + title() : '')">
            <button type="button" class="btn btn-xs join-item" [class.btn-primary]="theme() === 'inap'"
                    [class.btn-ghost]="theme() !== 'inap'" [attr.aria-pressed]="theme() === 'inap'" (click)="theme.set('inap')">Claro</button>
            <button type="button" class="btn btn-xs join-item" [class.btn-primary]="theme() === 'dark'"
                    [class.btn-ghost]="theme() !== 'dark'" [attr.aria-pressed]="theme() === 'dark'" (click)="theme.set('dark')">Oscuro</button>
          </div>
        </div>
        <!-- relative: el texto sr-only (absoluto) queda dentro de la vista previa que se desplaza, sin ensanchar la página. -->
        <div #preview [attr.data-theme]="theme()" class="relative bg-base-100 text-base-content" [class]="previewClass()"
             [innerHTML]="safeHtml()"></div>
      </div>
      <inap-code-block [code]="html()" language="HTML" [flatTop]="true" />
    </figure>
  `,
})
export class Example {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly site = inject(ThemeService);

  readonly html = input.required<string>();
  readonly title = input<string>();
  readonly description = input<string>();
  /** Clases del contenedor de la vista previa (alineación, padding). */
  readonly previewClass = input('flex flex-wrap items-center gap-3 p-6');

  /** Empieza con el tema del sitio; cada ejemplo puede cambiarlo. */
  protected readonly theme = linkedSignal<InapTheme>(() => this.site.theme());

  // Contenido escrito en el código fuente del sitio, nunca del usuario.
  protected readonly safeHtml = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.html()));

  private readonly preview = viewChild.required<ElementRef<HTMLElement>>('preview');

  constructor() {
    // Ejemplos interactivos: solo en el navegador, sobre el HTML ya insertado.
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const root = this.preview().nativeElement;
      const stops = [...root.querySelectorAll<HTMLElement>('[data-carousel]')].map(initCarouselDemo);
      // Con <base href="/">, «#id» iría al inicio del sitio: se enfoca el destino dentro del ejemplo.
      const onClick = (e: Event) => {
        const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a) return;
        e.preventDefault();
        const id = a.getAttribute('href')!.slice(1);
        const target = id ? root.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`) : null;
        target?.focus({ preventScroll: true });
      };
      root.addEventListener('click', onClick);
      destroyRef.onDestroy(() => {
        stops.forEach(stop => stop());
        root.removeEventListener('click', onClick);
      });
    });
  }
}
