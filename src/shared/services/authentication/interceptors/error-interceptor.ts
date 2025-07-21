import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Authentication } from '../authentication';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Authentication);
  const toastr = inject(ToastrService);
  const router = inject(Router);

  return next(req).pipe(catchError(err => {
      const isLoginRequest = req.url.includes('/auth/redirect/google');
      if([400,401].includes(err.status)){
        if (!isLoginRequest) {
          toastr.error(err.error.errorMessage,"Error");
          authService.logout();
        }
      }
      else if([500,501,503].includes(err.status)){
          router.navigateByUrl('Error');
      }
      const error = err.error?.message || err.statusText;
      return throwError(() => error);
    })
  );
};
