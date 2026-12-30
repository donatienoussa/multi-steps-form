export interface Compte {
  email: string;
  motDePasse: string;
  confirmation: string;
}

export interface Profil {
  prenom: string;
  nom: string;
  pays: string;
}

/** Modèle du formulaire : un groupe par étape de saisie. */
export interface Inscription {
  compte: Compte;
  profil: Profil;
}

/** Corps envoyé à l'API. */
export type InscriptionRequete = Omit<Compte, 'confirmation'> & Profil;

export const INSCRIPTION_INITIALE: Inscription = {
  compte: { email: '', motDePasse: '', confirmation: '' },
  profil: { prenom: '', nom: '', pays: '' },
};
