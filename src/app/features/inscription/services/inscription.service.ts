import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_ENDPOINTS } from '@constants/api.constants';
import { Observable } from 'rxjs';
import { Inscription, InscriptionRequete } from '../models/inscription.model';

@Injectable({ providedIn: 'root' })
export class InscriptionService {
  private readonly http = inject(HttpClient);

  inscrire({ compte, profil }: Inscription): Observable<void> {
    const requete: InscriptionRequete = {
      email: compte.email,
      motDePasse: compte.motDePasse,
      ...profil,
    };
    return this.http.post<void>(API_ENDPOINTS.inscriptions, requete);
  }
}
