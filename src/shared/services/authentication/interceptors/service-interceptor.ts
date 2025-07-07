import { HttpInterceptorFn, HttpXsrfTokenExtractor } from '@angular/common/http';
import { inject } from '@angular/core';
import { Authentication } from '../authentication';

export const serviceInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Authentication);

  const token = authService.getLoggedInUserToken();
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  
  return next(authReq);
};
