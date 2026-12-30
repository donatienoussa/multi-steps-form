import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { OPTIONS_PAYS } from '@constants/options.constants';
import { Champ } from '@shared/components/champ';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { Profil } from '../models/inscription.model';

@Component({
  selector: 'app-etape-profil',
  imports: [Champ, FormField, InputText, Select],
  host: { class: 'flex flex-col gap-4' },
  template: `
    <app-champ libelle="Prénom" pour="prenom" [champ]="groupe().prenom">
      <input pInputText id="prenom" autocomplete="given-name" [formField]="groupe().prenom" />
    </app-champ>
    <app-champ libelle="Nom" pour="nom" [champ]="groupe().nom">
      <input pInputText id="nom" autocomplete="family-name" [formField]="groupe().nom" />
    </app-champ>
    <app-champ libelle="Pays" pour="pays" [champ]="groupe().pays">
      <p-select
        inputId="pays"
        placeholder="Choisir un pays"
        optionLabel="label"
        optionValue="value"
        [options]="optionsPays"
        [formField]="groupe().pays"
      />
    </app-champ>
  `,
})
export class EtapeProfil {
  readonly groupe = input.required<FieldTree<Profil>>();
  protected readonly optionsPays = OPTIONS_PAYS;
}
