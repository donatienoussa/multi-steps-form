import { Component, computed, input } from '@angular/core';
import { OPTIONS_PAYS } from '@constants/options.constants';
import { Inscription } from '../models/inscription.model';

@Component({
  selector: 'app-etape-recap',
  template: `
    <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
      <dt class="font-medium">E-mail</dt>
      <dd>{{ inscription().compte.email }}</dd>
      <dt class="font-medium">Prénom</dt>
      <dd>{{ inscription().profil.prenom }}</dd>
      <dt class="font-medium">Nom</dt>
      <dd>{{ inscription().profil.nom }}</dd>
      <dt class="font-medium">Pays</dt>
      <dd>{{ pays() }}</dd>
    </dl>
  `,
})
export class EtapeRecap {
  readonly inscription = input.required<Inscription>();
  protected readonly pays = computed(
    () => OPTIONS_PAYS.find(({ value }) => value === this.inscription().profil.pays)?.label,
  );
}
