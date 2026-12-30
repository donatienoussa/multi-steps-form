import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { API_BASE_URL, API_ENDPOINTS } from '@constants/api.constants';
import { delay, of } from 'rxjs';

/**
 * Démo sans backend : répond à l'envoi de l'inscription sans rien transmettre ni enregistrer.
 * À retirer d'app.config.ts le jour où une vraie API existe.
 */
export const demoInterceptor: HttpInterceptorFn = (req, next) =>
  req.method === 'POST' && req.url === `${API_BASE_URL}/${API_ENDPOINTS.inscriptions}`
    ? of(new HttpResponse({ status: 200, body: null })).pipe(delay(800))
    : next(req);
