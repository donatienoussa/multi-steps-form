import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { Champ } from '@shared/components/champ';
import { InputText } from 'primeng/inputtext';
import { Compte } from '../models/inscription.model';

@Component({
  selector: 'app-etape-compte',
  imports: [Champ, FormField, InputText],
  host: { class: 'flex flex-col gap-4' },
  template: `
    <app-champ libelle="E-mail" pour="email" [champ]="groupe().email">
      <input pInputText id="email" type="email" autocomplete="email" [formField]="groupe().email" />
    </app-champ>
    <app-champ libelle="Mot de passe" pour="motDePasse" [champ]="groupe().motDePasse">
      <input
        pInputText
        id="motDePasse"
        type="password"
        autocomplete="new-password"
        [formField]="groupe().motDePasse"
      />
    </app-champ>
    <app-champ
      libelle="Confirmation du mot de passe"
      pour="confirmation"
      [champ]="groupe().confirmation"
    >
      <input
        pInputText
        id="confirmation"
        type="password"
        autocomplete="new-password"
        [formField]="groupe().confirmation"
      />
    </app-champ>
  `,
})
export class EtapeCompte {
  readonly groupe = input.required<FieldTree<Compte>>();
}
