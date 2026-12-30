import { Component, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
import { Erreurs } from './erreurs';

/** Habille un contrôle projeté avec son libellé et ses erreurs (visibles une fois le champ touché). */
@Component({
  selector: 'app-champ',
  imports: [Erreurs],
  host: { class: 'flex flex-col gap-1', '[class.intact]': '!champ()().touched()' },
  template: `
    <label class="font-medium" [for]="pour()">{{ libelle() }}</label>
    <ng-content />
    @if (champ()().touched()) {
      <app-erreurs [erreurs]="champ()().errors()" />
    }
  `,
  styles: `
    /* PrimeNG colore tout champ invalide, même vierge : on garde l'aspect normal avant le toucher. */
    :host(.intact) {
      --p-inputtext-invalid-border-color: var(--p-inputtext-border-color);
      --p-select-invalid-border-color: var(--p-select-border-color);
      --p-select-invalid-placeholder-color: var(--p-select-placeholder-color);
    }
    :host(.intact:focus-within) {
      --p-inputtext-invalid-border-color: var(--p-inputtext-focus-border-color);
      --p-select-invalid-border-color: var(--p-select-focus-border-color);
    }
  `,
})
export class Champ {
  readonly libelle = input.required<string>();
  /** Identifiant du contrôle projeté. */
  readonly pour = input.required<string>();
  readonly champ = input.required<FieldTree<string>>();
}
