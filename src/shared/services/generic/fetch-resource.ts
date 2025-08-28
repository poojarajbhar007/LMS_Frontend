import { Injectable, signal,  computed } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';

@Injectable({ providedIn: 'root' })
export class FetchResource {
  private _data = signal<any | null>(null);
  private _error = signal<{ message: string ; status: number | null; errObj:object | null } | null>(null);
  private _loading = signal<boolean>(false);

  readonly data = computed(() => this._data());
  readonly error = computed(() => this._error());
  readonly loading = computed(() => this._loading());

  async fetch<T>(observable$: Observable<any>): Promise<T | null> {
    this._loading.set(true);
    this._error.set(null);

    try {
      const result = await firstValueFrom(
        observable$.pipe(apiResponseHandler<T>())
      );
      this._data.set(result);
      return result;
    } catch (err: any) {
      const status = err?.status ?? null;
      let message = 'Unknown error';

      if (typeof err === 'string') {
        message = err;
      } else if (err?.error?.errors && typeof err.error.errors === 'object') {
        const firstFieldKey = Object.keys(err.error.errors)[0];
        const firstErrorMessages = err.error.errors[firstFieldKey];
        if (Array.isArray(firstErrorMessages) && firstErrorMessages.length > 0) {
          message = firstErrorMessages[0];
        }
      } else if (err?.message) {
        message = err.message;
      } else if (err?.error?.errorMessage) {
        message = err.error.errorMessage;

      }
      this._error.set({ message, status, errObj: this.error()?.errObj || null });
      if (err?.error) {
        const onlyMessage =
          Object.keys(err.error).length === 1 && "message" in err.error;
        if (onlyMessage) {
          this._error.set({ message: err.error.message, status, errObj: null });
          } else {
            this._error.set({ message, status, errObj: err.error });
          }
        }

      if(err?.status === 500)
      {
        this._error.set({ message: 'A server error occurred. Please try again later.', status, errObj: this.error()?.errObj || null });
      }

      if(message && (message.includes('http') || message.includes('https'))) {
          message = 'Something went wrong. Please try again later.';
          this._error.set({ message, status, errObj: err.error });
      }

      this._data.set(null);
      return null;
    } finally {
      this._loading.set(false);
    }
  }

  reset() {
    this._data.set(null);
    this._error.set(null);
    this._loading.set(false);
  }
}

