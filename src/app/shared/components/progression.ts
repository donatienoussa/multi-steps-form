import { Component, computed, input } from '@angular/core';

/** Cercle dont le périmètre se remplit à chaque étape franchie, avec le numéro d'étape au centre. */
@Component({
  selector: 'app-progression',
  host: {
    class: 'relative inline-grid size-14 shrink-0 place-items-center',
    role: 'progressbar',
    'aria-label': 'Progression du formulaire',
    'aria-valuemin': '0',
    '[attr.aria-valuemax]': 'total()',
    '[attr.aria-valuenow]': 'franchies()',
    '[attr.aria-valuetext]': 'texte()',
  },
  template: `
    <svg class="absolute inset-0 -rotate-90" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle
        class="stroke-slate-200 dark:stroke-zinc-700"
        cx="28"
        cy="28"
        r="25"
        stroke-width="4"
      />
      <!-- pathLength="1" : le décalage est directement la part restante. -->
      <circle
        class="text-primary transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none"
        cx="28"
        cy="28"
        r="25"
        stroke="currentColor"
        stroke-width="4"
        pathLength="1"
        stroke-dasharray="1"
        [style.stroke-dashoffset]="1 - franchies() / total()"
      />
    </svg>
    <span class="text-lg font-semibold" aria-hidden="true">{{ numero() }}</span>
  `,
})
export class Progression {
  /** Nombre d'étapes déjà franchies. */
  readonly franchies = input.required<number>();
  readonly total = input.required<number>();

  protected readonly numero = computed(() => Math.min(this.franchies() + 1, this.total()));
  protected readonly texte = computed(() =>
    this.franchies() >= this.total() ? 'Terminé' : `Étape ${this.numero()} sur ${this.total()}`,
  );
}
