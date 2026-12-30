import {
  HttpRequest,
  HttpResponse,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { apiInterceptor } from '@core/interceptors/api.interceptor';
import { demoInterceptor } from '@core/interceptors/demo.interceptor';
import { firstValueFrom } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(withInterceptors([apiInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    harness = await RouterTestingHarness.create('/');
    page = harness.fixture.nativeElement;
  });

  const saisir = (id: string, valeur: string) => {
    const champ = page.querySelector<HTMLInputElement>(`#${id}`)!;
    champ.value = valeur;
    champ.dispatchEvent(new Event('input'));
  };
  const valider = async () => {
    page.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await harness.fixture.whenStable();
  };
  const remplirCompte = async () => {
    saisir('email', 'a@exemple.fr');
    saisir('motDePasse', 'motdepasse');
    saisir('confirmation', 'motdepasse');
    await valider();
  };

  it("crée l'application", () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it("redirige vers l'inscription", () => {
    expect(page.querySelector('h1')?.textContent).toContain('Multi-step-form');
    expect(page.textContent).toContain('Étape 1 sur 3');
  });

  it('bascule le thème et retient le choix', async () => {
    const racine = document.documentElement;
    const bouton = page.querySelector<HTMLElement>('header button')!;
    bouton.click();
    await harness.fixture.whenStable();
    expect(racine.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(bouton.getAttribute('aria-label')).toBe('Passer en mode clair');
    bouton.click();
    expect(racine.classList.contains('dark')).toBe(false);
  });

  it('affiche la page explicative', async () => {
    await harness.navigateByUrl('/quand-utiliser');
    expect(page.querySelector('h1')?.textContent).toContain('Quand utiliser');
  });

  it("simule l'envoi en démo", async () => {
    const reponse = await firstValueFrom(
      demoInterceptor(new HttpRequest('POST', '/api/inscriptions', {}), () => {
        throw new Error('La requête ne doit pas partir');
      }),
    );
    expect((reponse as HttpResponse<unknown>).status).toBe(200);
  });

  it("bloque l'étape tant qu'elle est invalide", async () => {
    await valider();
    expect(page.textContent).toContain('Étape 1 sur 3');
    expect(page.textContent).toContain("L'e-mail est obligatoire");
  });

  it("parcourt les étapes, envoie l'inscription et gère un échec", async () => {
    const franchies = () =>
      page.querySelector('[role="progressbar"]')!.getAttribute('aria-valuenow');
    expect(franchies()).toBe('0');
    await remplirCompte();
    expect(page.textContent).toContain('Étape 2 sur 3');
    expect(franchies()).toBe('1');

    saisir('prenom', 'Ada');
    saisir('nom', 'Lovelace');
    page.querySelector<HTMLElement>('#pays')!.click();
    await harness.fixture.whenStable();
    const france = [...document.querySelectorAll<HTMLElement>('[role="option"]')].find((o) =>
      o.textContent?.includes('France'),
    );
    france!.click();
    await harness.fixture.whenStable();
    await valider();
    expect(page.textContent).toContain('Étape 3 sur 3');
    expect(page.textContent).toContain('France');

    const http = TestBed.inject(HttpTestingController);
    const envoyer = () =>
      page.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    envoyer();
    http.expectOne('/api/inscriptions').flush(null, { status: 500, statusText: 'Erreur' });
    await vi.waitFor(() => expect(page.textContent).toContain("L'inscription a échoué"));

    envoyer();
    const requete = http.expectOne('/api/inscriptions');
    expect(requete.request.body).toEqual({
      email: 'a@exemple.fr',
      motDePasse: 'motdepasse',
      prenom: 'Ada',
      nom: 'Lovelace',
      pays: 'FR',
    });
    requete.flush(null);
    await vi.waitFor(() => expect(page.textContent).toContain('Données enregistrées'));
    expect(franchies()).toBe('3');
  });
});
