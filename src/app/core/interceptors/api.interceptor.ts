import { HttpInterceptorFn } from '@angular/common/http';
import { API_BASE_URL } from '@constants/api.constants';

/** Préfixe les URL relatives avec l'URL de base de l'API ; laisse les URL absolues intactes. */
export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  if (/^(https?:)?\/\//i.test(req.url)) {
    return next(req);
  }
  return next(req.clone({ url: `${API_BASE_URL}/${req.url.replace(/^\//, '')}` }));
};
