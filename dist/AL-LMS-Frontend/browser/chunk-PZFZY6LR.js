import {
  CookieService
} from "./chunk-3CYZYI2Z.js";
import {
  GET_COMPANY_HOLIDAYS,
  GET_EMPLOYEE_LEAVE
} from "./chunk-JZXJ4XA6.js";
import {
  HttpClient,
  HttpHeaders
} from "./chunk-NTXSY4GD.js";
import {
  BehaviorSubject,
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-B4KHZMIM.js";

// src/shared/services/core-services/employee-module-service.ts
var EmployeeModuleService = class _EmployeeModuleService {
  http;
  cookieService;
  leaveSubject = new BehaviorSubject([]);
  $Holidays = new BehaviorSubject([]);
  leave$ = this.leaveSubject.asObservable();
  holiday$ = this.$Holidays.asObservable();
  constructor(http, cookieService) {
    this.http = http;
    this.cookieService = cookieService;
  }
  /** Get common auth headers using cookie */
  getAuthHeaders() {
    const userStr = this.cookieService.get("loggedInUser");
    if (!userStr) {
      console.error("\u26A0\uFE0F User not logged in or cookie missing");
      return null;
    }
    try {
      const token = JSON.parse(userStr)?.token;
      return new HttpHeaders({
        "Authorization": `Bearer ${token}`,
        "Accept": "application/json"
      });
    } catch (e) {
      console.error("\u26A0\uFE0F Invalid token in cookie", e);
      return null;
    }
  }
  /** Fetch employee leave data and update observable */
  fetchEmployeeLeave() {
    const headers = this.getAuthHeaders();
    if (!headers)
      return;
    this.http.get(GET_EMPLOYEE_LEAVE, { headers }).subscribe({
      next: (res) => {
        if (res.success) {
          this.leaveSubject.next(res.data);
          console.log("\u2705 Leave data fetched:", res.data);
        } else {
          console.warn("\u274C Leave fetch failed: success=false");
        }
      },
      error: (err) => console.error("\u274C Error fetching leave data:", err)
    });
  }
  /** Fetch company holidays and update observable */
  fetchCompanyHolidays() {
    const headers = this.getAuthHeaders();
    if (!headers)
      return;
    this.http.get(GET_COMPANY_HOLIDAYS, { headers }).subscribe({
      next: (res) => {
        this.$Holidays.next(res);
        console.log("\u2705 Holidays fetched:", res);
      },
      error: (err) => console.error("\u274C Error fetching holidays:", err)
    });
  }
  static \u0275fac = function EmployeeModuleService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmployeeModuleService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(CookieService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EmployeeModuleService, factory: _EmployeeModuleService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmployeeModuleService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }, { type: CookieService }], null);
})();

export {
  EmployeeModuleService
};
//# sourceMappingURL=chunk-PZFZY6LR.js.map
