import { map, catchError, throwError, OperatorFunction } from 'rxjs';

export function apiResponseHandler<T>(): OperatorFunction<any, T> {
  return source$ =>
    source$.pipe(
      map(res => {
        if (res.success) {
          return res.response as T;
        } else {
          throw new Error(res.message || 'API call failed');
        }
      }),
      catchError(error => {
        return throwError(() => error.error?.message || error.message || 'An error occurred');
      })
    );
}
