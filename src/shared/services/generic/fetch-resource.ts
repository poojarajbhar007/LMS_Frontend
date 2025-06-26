import { Injectable, signal, effect, Inject, Injector, runInInjectionContext, computed } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';

@Injectable({ providedIn: 'root' })
export class FetchResource {
  private _data = signal<any | null>(null);
  private _error = signal<{ message: string; status: number | null } | null>(null);
  private _loading = signal<boolean>(false);

  // Public readonly signals for template or component use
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
      const message =
        typeof err === 'string'
          ? err
          : err?.message || err?.error?.errorMessage || 'Unknown error';
      this._error.set({ message, status });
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

