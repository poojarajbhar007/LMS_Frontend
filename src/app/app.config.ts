import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {  provideToastr } from 'ngx-toastr';
import {provideAnimationsAsync} from "@angular/platform-browser/animations/async";

import { routes } from './app.routes';
import { serviceInterceptor } from '../shared/services/authentication/interceptors/service-interceptor';
import { errorInterceptor } from '../shared/services/authentication/interceptors/error-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([serviceInterceptor, errorInterceptor])
    ),
    provideAnimationsAsync(),
    provideToastr({
      timeOut: 3000,
      progressBar: true,
      closeButton: true
    })
  ]
};
