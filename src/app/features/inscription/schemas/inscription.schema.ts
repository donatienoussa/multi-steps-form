import { email, minLength, required, schema, validate } from '@angular/forms/signals';
import { Inscription } from '../models/inscription.model';

export const inscriptionSchema = schema<Inscription>(({ compte, profil }) => {
  required(compte.email, { message: "L'e-mail est obligatoire" });
  email(compte.email, { message: "L'e-mail est invalide" });
  required(compte.motDePasse, { message: 'Le mot de passe est obligatoire' });
  minLength(compte.motDePasse, 8, { message: '8 caractères minimum' });
  required(compte.confirmation, { message: 'Confirmez le mot de passe' });
  validate(compte.confirmation, ({ value, valueOf }) =>
    value() && value() !== valueOf(compte.motDePasse)
      ? { kind: 'confirmation', message: 'Les mots de passe ne correspondent pas' }
      : undefined,
  );

  required(profil.prenom, { message: 'Le prénom est obligatoire' });
  required(profil.nom, { message: 'Le nom est obligatoire' });
  required(profil.pays, { message: 'Le pays est obligatoire' });
});
