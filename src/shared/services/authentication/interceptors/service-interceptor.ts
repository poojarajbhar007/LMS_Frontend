import { HttpInterceptorFn, HttpXsrfTokenExtractor } from '@angular/common/http';
import { inject } from '@angular/core';
import { Authentication } from '../authentication';

export const serviceInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Authentication);

  const token = authService.getLoggedInUserToken();
  
  const headers: { [key: string]: string } = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const authReq = req.clone({
    setHeaders: headers
  });
  
  return next(authReq);
};
