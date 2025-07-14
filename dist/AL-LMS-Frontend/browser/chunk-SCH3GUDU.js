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
} from "./chunk-IMQZYDDY.js";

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
      if (res.success === false) {
        throw new Error(res.message || res.error || "API call failed");
      }
      if (res !== null && res !== void 0) {
        return res;
      }
    }
    return res;
  }), catchError((error) => {
    return throwError(() => error.error?.message || error.message || "An error occurred");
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
      console.log("Fetch result:", result);
      this._data.set(result);
      return result;
    } catch (err) {
      const status = err?.status ?? null;
      const message = typeof err === "string" ? err : err?.message || err?.error?.errorMessage || "Unknown error";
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

// src/shared/constants/urls.ts
var LOCAL_BACKEND_URL = "http://localhost:8000/api";
var API_BASE_URL = "https://lms.acelucid.com/api";
var LOGIN_URL = API_BASE_URL + "/auth/redirect/google";
var SUPPORT_URL = API_BASE_URL + "/user-reports";
var ROLE_SELECTION = API_BASE_URL + "/auth/select-role";
var EMPLOYEES_API = LOCAL_BACKEND_URL + "/employees";
var GET_EMPLOYEE = LOCAL_BACKEND_URL + "/employees/getEmployeeByEmployeeId";
var FINANCIALS_API = LOCAL_BACKEND_URL + "/financials";

export {
  LOGIN_URL,
  SUPPORT_URL,
  ROLE_SELECTION,
  EMPLOYEES_API,
  GET_EMPLOYEE,
  FINANCIALS_API,
  apiResponseHandler,
  FetchResource
};
//# sourceMappingURL=chunk-SCH3GUDU.js.map
