import { DOCUMENT, inject, Injectable, signal } from '@angular/core';

/** Thème clair ou sombre. L'état initial est posé par le script d'index.html. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly racine = inject(DOCUMENT).documentElement;
  private readonly etat = signal(this.racine.classList.contains('dark'));

  readonly sombre = this.etat.asReadonly();

  basculer(): void {
    const sombre = !this.etat();
    this.etat.set(sombre);
    this.racine.classList.toggle('dark', sombre);
    try {
      localStorage.setItem('theme', sombre ? 'dark' : 'light');
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la session.
    }
  }
}
