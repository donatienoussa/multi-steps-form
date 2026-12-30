import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTES } from '@constants/routes.constants';

@Component({
  selector: 'app-guide-page',
  imports: [RouterLink],
  template: `
    <article class="flex flex-col gap-8 leading-relaxed">
      <header class="flex flex-col gap-3">
        <h1 class="text-2xl font-semibold">Quand utiliser ce type de formulaire ?</h1>
        <p>
          Un formulaire multi-étapes découpe une longue saisie en petits groupes de questions. On ne
          voit qu'un groupe à la fois, et chaque étape est vérifiée avant de passer à la suivante.
        </p>
      </header>

      <section class="flex flex-col gap-3">
        <h2 class="text-lg font-semibold">Il est utile quand…</h2>
        <ul class="flex list-disc flex-col gap-2 pl-5">
          <li>il y a beaucoup de champs, et tout afficher d'un coup découragerait ;</li>
          <li>les questions se regroupent par thème, comme le compte puis le profil ;</li>
          <li>les réponses à une étape déterminent les questions suivantes ;</li>
          <li>il faut relire ses réponses avant un envoi important.</li>
        </ul>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-lg font-semibold">Quelques exemples</h2>
        <ul class="flex list-disc flex-col gap-2 pl-5">
          <li>Commande en ligne : panier, livraison, paiement, confirmation.</li>
          <li>Inscription à un service : compte, profil, préférences.</li>
          <li>Demande de devis ou d'assurance : besoin, situation, coordonnées.</li>
          <li>Candidature ou dossier administratif : identité, parcours, pièces jointes.</li>
        </ul>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-lg font-semibold">Mieux vaut l'éviter quand…</h2>
        <ul class="flex list-disc flex-col gap-2 pl-5">
          <li>
            il n'y a que quelques champs : une connexion ou un contact tient sur une seule page ;
          </li>
          <li>
            il faut comparer ou modifier souvent des réponses placées à des étapes différentes ;
          </li>
          <li>
            le formulaire est rempli toute la journée par des habitués, que les clics ralentissent.
          </li>
        </ul>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-lg font-semibold">Pour qu'il fonctionne bien</h2>
        <ul class="flex list-disc flex-col gap-2 pl-5">
          <li>Indiquer où l'on en est et combien d'étapes il reste.</li>
          <li>Signaler les erreurs à l'étape concernée, pas à la fin.</li>
          <li>Permettre de revenir en arrière sans perdre sa saisie.</li>
          <li>Terminer par un récapitulatif, puis une confirmation claire.</li>
        </ul>
      </section>

      <p>
        <a class="font-medium underline" [routerLink]="['/', routes.inscription]"
          >Essayer le formulaire</a
        >
      </p>
    </article>
  `,
})
export class GuidePage {
  protected readonly routes = ROUTES;
}
