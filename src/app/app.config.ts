import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {  provideToastr } from 'ngx-toastr';
import {provideAnimationsAsync} from "@angular/platform-browser/animations/async";

import { routes } from './app.routes';
import { serviceInterceptor } from '../shared/services/authentication/interceptors/service-interceptor';
import { errorInterceptor } from '../shared/services/authentication/interceptors/error-interceptor';

import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { CustomDateAdapter, MY_DATE_FORMATS } from '../shared/helper/validators/custom-date-adapter';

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
    }),
    { provide: DateAdapter, useClass: CustomDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' }
  ]
};
