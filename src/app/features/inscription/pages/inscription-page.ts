import { Component, inject, signal } from '@angular/core';
import { form, submit, ValidationError } from '@angular/forms/signals';
import { Erreurs } from '@shared/components/erreurs';
import { Progression } from '@shared/components/progression';
import { Succes } from '@shared/components/succes';
import { ButtonDirective } from 'primeng/button';
import { firstValueFrom } from 'rxjs';
import { EtapeCompte } from '../components/etape-compte';
import { EtapeProfil } from '../components/etape-profil';
import { EtapeRecap } from '../components/etape-recap';
import { INSCRIPTION_INITIALE } from '../models/inscription.model';
import { inscriptionSchema } from '../schemas/inscription.schema';
import { InscriptionService } from '../services/inscription.service';

const ETAPES = ['Compte', 'Profil', 'Récapitulatif'] as const;

@Component({
  selector: 'app-inscription-page',
  host: {
    class:
      'block rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900',
  },
  imports: [ButtonDirective, Erreurs, EtapeCompte, EtapeProfil, EtapeRecap, Progression, Succes],
  template: `
    <div class="mb-8 flex items-center gap-4">
      <app-progression [franchies]="terminee() ? etapes.length : etape()" [total]="etapes.length" />
      <div>
        <h1 class="text-2xl font-semibold">Multi-step-form</h1>
        @if (!terminee()) {
          <p class="text-sm text-slate-600 dark:text-zinc-400">
            Étape {{ etape() + 1 }} sur {{ etapes.length }} : {{ etapes[etape()] }}
          </p>
        }
      </div>
    </div>

    @if (terminee()) {
      <app-succes message="Données enregistrées" />
    } @else {
      <form class="flex flex-col gap-6" novalidate (submit)="valider($event)">
        @switch (etape()) {
          @case (0) {
            <app-etape-compte [groupe]="formulaire.compte" />
          }
          @case (1) {
            <app-etape-profil [groupe]="formulaire.profil" />
          }
          @case (2) {
            <app-etape-recap [inscription]="modele()" />
            <app-erreurs [erreurs]="erreursServeur()" />
          }
        }

        <div class="flex justify-between">
          @if (etape() > 0) {
            <button
              pButton
              type="button"
              severity="secondary"
              [disabled]="formulaire().submitting()"
              (click)="precedent()"
            >
              Précédent
            </button>
          }
          <button pButton class="ml-auto" type="submit" [disabled]="formulaire().submitting()">
            @if (formulaire().submitting()) {
              <span
                class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                aria-hidden="true"
              ></span>
            }
            {{ etape() === etapes.length - 1 ? 'Confirmer' : 'Suivant' }}
          </button>
        </div>
      </form>
    }
  `,
})
export class InscriptionPage {
  private readonly service = inject(InscriptionService);

  protected readonly etapes = ETAPES;
  protected readonly etape = signal(0);
  protected readonly terminee = signal(false);
  /** Hors du formulaire : une erreur retournée à submit() empêcherait de réessayer sans ressaisie. */
  protected readonly erreursServeur = signal<ValidationError[]>([]);
  protected readonly modele = signal(INSCRIPTION_INITIALE);
  protected readonly formulaire = form(this.modele, inscriptionSchema);

  /** Valide le groupe de l'étape courante puis avance, ou envoie le tout à la dernière étape. */
  protected async valider(event: Event): Promise<void> {
    event.preventDefault();
    switch (this.etape()) {
      case 0:
        await submit(this.formulaire.compte, async () => this.etape.set(1));
        break;
      case 1:
        await submit(this.formulaire.profil, async () => this.etape.set(2));
        break;
      default:
        await this.envoyer();
    }
  }

  protected precedent(): void {
    this.erreursServeur.set([]);
    this.etape.update((etape) => etape - 1);
  }

  private async envoyer(): Promise<void> {
    this.erreursServeur.set([]);
    await submit(this.formulaire, async () => {
      try {
        await firstValueFrom(this.service.inscrire(this.modele()), { defaultValue: undefined });
        this.terminee.set(true);
      } catch {
        this.erreursServeur.set([
          { kind: 'serveur', message: "L'inscription a échoué. Veuillez réessayer." },
        ]);
      }
    });
  }
}
