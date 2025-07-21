import { map, catchError, throwError, OperatorFunction } from 'rxjs';

export function apiResponseHandler<T>(): OperatorFunction<any, T> {
  return (source$) =>
    source$.pipe(
      map((res) => {
        if (res && typeof res === 'object') {
          if (res.success === true && res.data) {
            return res.data as T;
          }

          if (res.success === true && res.response) {
            return res.response as T;
          }

          if (res.status === 'success' && res.data) {
            return res.data as T;
          }

          if (res.success === undefined) {
            return res as T;
          }

          if (res.success === false) {
            throw new Error(res.message || res.error || 'API call failed');
          }

          if(res !== null && res !== undefined){
            return res as T;
          }
        }

        return res as T;
      }),
      catchError((error) => {
        return throwError(() => error.error?.message || error.message || 'An error occurred');
      })
    );
}
