import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { primengConfig } from '@core/config/primeng.config';
import { apiInterceptor } from '@core/interceptors/api.interceptor';
import { demoInterceptor } from '@core/interceptors/demo.interceptor';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([apiInterceptor, demoInterceptor])),
    providePrimeNG(primengConfig),
  ],
};
