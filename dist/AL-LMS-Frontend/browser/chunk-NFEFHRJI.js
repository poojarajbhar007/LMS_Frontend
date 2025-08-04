import {
  apiResponseHandler
} from "./chunk-3K47ZHXT.js";
import {
  EMPLOYEES_API,
  FINANCIALS_API,
  GET_EMPLOYEE,
  UPDATE_EMPLOYEE_STATUS
} from "./chunk-LCN3JXVG.js";
import {
  HttpClient
} from "./chunk-6EJMR62C.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-B4KHZMIM.js";

// src/shared/services/core-services/employee-management.ts
var EmployeeManagement = class _EmployeeManagement {
  http;
  constructor(http) {
    this.http = http;
  }
  getAllEmployees() {
    const url = EMPLOYEES_API;
    return this.http.get(url).pipe(apiResponseHandler());
  }
  getEmployeeById(employee_id) {
    const url = `${GET_EMPLOYEE}/${employee_id}`;
    return this.http.get(url).pipe(apiResponseHandler());
  }
  updateEmployeePersonalDetails(employee_id, data) {
    const url = `${EMPLOYEES_API}/${employee_id}`;
    return this.http.put(url, data).pipe(apiResponseHandler());
  }
  updateEmployeeStatus(employee_id, status) {
    const url = `${UPDATE_EMPLOYEE_STATUS}/${employee_id}/status/${status}`;
    return this.http.put(url, {}).pipe(apiResponseHandler());
  }
  addEmployee(data) {
    const url = EMPLOYEES_API;
    return this.http.post(url, data).pipe(apiResponseHandler());
  }
  deleteEmployee(employee_id) {
    const url = `${EMPLOYEES_API}/${employee_id}`;
    return this.http.delete(url).pipe(apiResponseHandler());
  }
  getFinancials(employee_id) {
    const url = FINANCIALS_API;
    return this.http.get(url, { params: { user_id: employee_id } }).pipe(apiResponseHandler());
  }
  addFinancials(data) {
    const url = FINANCIALS_API;
    return this.http.post(url, data).pipe(apiResponseHandler());
  }
  updateFinancials(data) {
    const url = FINANCIALS_API;
    return this.http.put(url, data).pipe(apiResponseHandler());
  }
  getFinancialsById(user_id) {
    const url = FINANCIALS_API;
    return this.http.get(url, { params: { user_id } }).pipe(apiResponseHandler());
  }
  static \u0275fac = function EmployeeManagement_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmployeeManagement)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EmployeeManagement, factory: _EmployeeManagement.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmployeeManagement, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  EmployeeManagement
};
//# sourceMappingURL=chunk-NFEFHRJI.js.map
