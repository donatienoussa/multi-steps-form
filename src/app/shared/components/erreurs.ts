import { Component, input } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';

/** Affiche une liste d'erreurs de validation. */
@Component({
  selector: 'app-erreurs',
  template: `
    @for (erreur of erreurs(); track $index) {
      <p class="text-sm text-red-600 dark:text-red-400" role="alert">
        {{ erreur.message ?? 'Valeur invalide' }}
      </p>
    }
  `,
})
export class Erreurs {
  readonly erreurs = input.required<readonly ValidationError[]>();
}
