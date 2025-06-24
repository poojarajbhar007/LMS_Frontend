import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authentication } from '../authentication';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(Authentication);
  const router = inject(Router);

  const isLoggedIn = authService.isUserLoggedIn();
  
  if(isLoggedIn){
    return true;
  }
  else{
    router.navigate(['/']);
    return false;
  }
};
