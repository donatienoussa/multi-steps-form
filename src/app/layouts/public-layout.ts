import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LIENS } from '@constants/liens.constants';
import { ROUTES } from '@constants/routes.constants';
import { ThemeService } from '@core/services/theme.service';
import { ButtonDirective } from 'primeng/button';

@Component({
  selector: 'app-public-layout',
  imports: [ButtonDirective, RouterLink, RouterLinkActive, RouterOutlet],
  host: { class: 'flex min-h-dvh flex-col' },
  template: `
    <header class="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-4">
      <nav class="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Navigation principale">
        <a
          class="hover:underline"
          [routerLink]="['/', routes.inscription]"
          routerLinkActive="font-semibold"
          ariaCurrentWhenActive="page"
          >Formulaire</a
        >
        <a
          class="hover:underline"
          [routerLink]="['/', routes.guide]"
          routerLinkActive="font-semibold"
          ariaCurrentWhenActive="page"
          >Quand l'utiliser ?</a
        >
      </nav>
      <button
        pButton
        class="shrink-0"
        type="button"
        severity="secondary"
        text
        rounded
        iconOnly
        [attr.aria-label]="theme.sombre() ? 'Passer en mode clair' : 'Passer en mode sombre'"
        (click)="theme.basculer()"
      >
        <svg
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          @if (theme.sombre()) {
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            />
          } @else {
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          }
        </svg>
      </button>
    </header>

    <main class="mx-auto w-full max-w-xl grow px-4 py-8">
      <router-outlet />
    </main>

    <footer
      class="flex justify-center gap-6 border-t border-slate-200 px-4 py-6 text-sm dark:border-zinc-800"
    >
      <a class="hover:underline" [href]="liens.github" target="_blank" rel="noopener">
        Code source sur GitHub
      </a>
      <a class="hover:underline" [href]="liens.portfolio" target="_blank" rel="noopener">
        Mon portfolio
      </a>
    </footer>
  `,
})
export class PublicLayout {
  protected readonly theme = inject(ThemeService);
  protected readonly routes = ROUTES;
  protected readonly liens = LIENS;
}
