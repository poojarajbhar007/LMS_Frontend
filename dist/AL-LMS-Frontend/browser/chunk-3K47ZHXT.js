import {
  Injectable,
  catchError,
  computed,
  firstValueFrom,
  map,
  setClassMetadata,
  signal,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-B4KHZMIM.js";

// src/shared/pipes/operators/api-response.operator.ts
function apiResponseHandler() {
  return (source$) => source$.pipe(map((res) => {
    if (res && typeof res === "object") {
      if (res.success === true && res.data) {
        return res.data;
      }
      if (res.success === true && res.response) {
        return res.response;
      }
      if (res.status === "success" && res.data) {
        return res.data;
      }
      if (res.success === void 0) {
        return res;
      }
      if (res.success === false || res.status === "fail") {
        console.error("API Error:", res);
        throw {
          status: res.statusCode || 422,
          error: res,
          message: res.message || "Validation error"
        };
      }
      if (res !== null && res !== void 0) {
        return res;
      }
    }
    return res;
  }), catchError((error) => {
    return throwError(() => error);
  }));
}

// src/shared/services/generic/fetch-resource.ts
var FetchResource = class _FetchResource {
  _data = signal(null);
  _error = signal(null);
  _loading = signal(false);
  data = computed(() => this._data());
  error = computed(() => this._error());
  loading = computed(() => this._loading());
  async fetch(observable$) {
    this._loading.set(true);
    this._error.set(null);
    try {
      const result = await firstValueFrom(observable$.pipe(apiResponseHandler()));
      this._data.set(result);
      return result;
    } catch (err) {
      const status = err?.status ?? null;
      let message = "Unknown error";
      if (typeof err === "string") {
        message = err;
      } else if (err?.error?.errors && typeof err.error.errors === "object") {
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
      if (message && (message.includes("http") || message.includes("https"))) {
        message = "Something went wrong. Please try again later.";
      }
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
  static \u0275fac = function FetchResource_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FetchResource)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FetchResource, factory: _FetchResource.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FetchResource, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  apiResponseHandler,
  FetchResource
};
//# sourceMappingURL=chunk-3K47ZHXT.js.map
