import {
  CommonModule
} from "./chunk-I3424TXH.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-IMQZYDDY.js";

// src/components/employee-management/employee-management.ts
var _forTrack0 = ($index, $item) => $item.id;
function EmployeeManagement_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 11)(1, "td", 21)(2, "div", 14)(3, "div", 22)(4, "div", 23);
    \u0275\u0275element(5, "i", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 17)(7, "div", 25);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 18);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(11, "td", 21)(12, "div", 26);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 21)(15, "div", 26);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 27)(18, "button", 28);
    \u0275\u0275listener("click", function EmployeeManagement_For_22_Template_button_click_18_listener() {
      const employee_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.editEmployee(employee_r2));
    });
    \u0275\u0275text(19, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 29);
    \u0275\u0275listener("click", function EmployeeManagement_For_22_Template_button_click_20_listener() {
      const employee_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteEmployee(employee_r2.id));
    });
    \u0275\u0275text(21, " Delete ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const employee_r2 = ctx.$implicit;
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(employee_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(employee_r2.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(employee_r2.department);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(employee_r2.position);
  }
}
var EmployeeManagement = class _EmployeeManagement {
  employees = [
    { id: 1, name: "John Doe", email: "john@company.com", department: "Engineering", position: "Senior Developer" },
    { id: 2, name: "Jane Smith", email: "jane@company.com", department: "Marketing", position: "Marketing Manager" },
    { id: 3, name: "Mike Johnson", email: "mike@company.com", department: "HR", position: "HR Specialist" }
  ];
  addEmployee() {
    console.log("Add employee functionality");
  }
  editEmployee(employee) {
    console.log("Edit employee:", employee);
  }
  deleteEmployee(employeeId) {
    console.log("Delete employee:", employeeId);
  }
  static \u0275fac = function EmployeeManagement_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmployeeManagement)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmployeeManagement, selectors: [["app-employee-management"]], decls: 51, vars: 1, consts: [[1, "p-6"], [1, "flex", "justify-between", "items-center", "mb-6"], [1, "text-2xl", "font-bold", "text-gray-900"], [1, "bg-white", "rounded-lg", "shadow", "border", "overflow-hidden"], [1, "px-6", "py-4", "border-b", "border-gray-200"], [1, "text-lg", "font-semibold", "text-gray-900"], [1, "overflow-x-auto"], [1, "min-w-full", "divide-y", "divide-gray-200"], [1, "bg-gray-50"], [1, "px-6", "py-3", "text-left", "text-xs", "font-medium", "text-gray-500", "uppercase", "tracking-wider"], [1, "bg-white", "divide-y", "divide-gray-200"], [1, "hover:bg-gray-50"], [1, "mt-6", "grid", "grid-cols-1", "md:grid-cols-3", "gap-6"], [1, "bg-white", "p-6", "rounded-lg", "shadow", "border"], [1, "flex", "items-center"], [1, "flex-shrink-0"], [1, "fas", "fa-users", "text-blue-500", "text-2xl"], [1, "ml-4"], [1, "text-sm", "text-gray-500"], [1, "fas", "fa-building", "text-green-500", "text-2xl"], [1, "fas", "fa-user-plus", "text-purple-500", "text-2xl"], [1, "px-6", "py-4", "whitespace-nowrap"], [1, "flex-shrink-0", "h-10", "w-10"], [1, "h-10", "w-10", "rounded-full", "bg-gray-300", "flex", "items-center", "justify-center"], [1, "fas", "fa-user", "text-gray-600"], [1, "text-sm", "font-medium", "text-gray-900"], [1, "text-sm", "text-gray-900"], [1, "px-6", "py-4", "whitespace-nowrap", "text-sm", "font-medium"], [1, "text-indigo-600", "hover:text-indigo-900", "mr-4", 3, "click"], [1, "text-red-600", "hover:text-red-900", 3, "click"]], template: function EmployeeManagement_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
      \u0275\u0275text(3, "Employee Management");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "div", 3)(5, "div", 4)(6, "h3", 5);
      \u0275\u0275text(7, "Employee List");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 6)(9, "table", 7)(10, "thead", 8)(11, "tr")(12, "th", 9);
      \u0275\u0275text(13, " Employee ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "th", 9);
      \u0275\u0275text(15, " Department ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "th", 9);
      \u0275\u0275text(17, " Position ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th", 9);
      \u0275\u0275text(19, " Actions ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "tbody", 10);
      \u0275\u0275repeaterCreate(21, EmployeeManagement_For_22_Template, 22, 4, "tr", 11, _forTrack0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(23, "div", 12)(24, "div", 13)(25, "div", 14)(26, "div", 15);
      \u0275\u0275element(27, "i", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 17)(29, "div", 2);
      \u0275\u0275text(30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 18);
      \u0275\u0275text(32, "Total Employees");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(33, "div", 13)(34, "div", 14)(35, "div", 15);
      \u0275\u0275element(36, "i", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 17)(38, "div", 2);
      \u0275\u0275text(39, "3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 18);
      \u0275\u0275text(41, "Departments");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(42, "div", 13)(43, "div", 14)(44, "div", 15);
      \u0275\u0275element(45, "i", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div", 17)(47, "div", 2);
      \u0275\u0275text(48, "2");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "div", 18);
      \u0275\u0275text(50, "New This Month");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(21);
      \u0275\u0275repeater(ctx.employees);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.employees.length);
    }
  }, dependencies: [CommonModule], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmployeeManagement, [{
    type: Component,
    args: [{ selector: "app-employee-management", imports: [CommonModule], standalone: true, template: '<div class="p-6">\n  <div class="flex justify-between items-center mb-6">\n    <h2 class="text-2xl font-bold text-gray-900">Employee Management</h2>\n\n  </div>\n\n  <div class="bg-white rounded-lg shadow border overflow-hidden">\n    <div class="px-6 py-4 border-b border-gray-200">\n      <h3 class="text-lg font-semibold text-gray-900">Employee List</h3>\n    </div>\n    \n    <div class="overflow-x-auto">\n      <table class="min-w-full divide-y divide-gray-200">\n        <thead class="bg-gray-50">\n          <tr>\n            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">\n              Employee\n            </th>\n            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">\n              Department\n            </th>\n            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">\n              Position\n            </th>\n            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">\n              Actions\n            </th>\n          </tr>\n        </thead>\n        <tbody class="bg-white divide-y divide-gray-200">\n          @for (employee of employees; track employee.id) {\n            <tr class="hover:bg-gray-50">\n              <td class="px-6 py-4 whitespace-nowrap">\n                <div class="flex items-center">\n                  <div class="flex-shrink-0 h-10 w-10">\n                    <div class="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">\n                      <i class="fas fa-user text-gray-600"></i>\n                    </div>\n                  </div>\n                  <div class="ml-4">\n                    <div class="text-sm font-medium text-gray-900">{{ employee.name }}</div>\n                    <div class="text-sm text-gray-500">{{ employee.email }}</div>\n                  </div>\n                </div>\n              </td>\n              <td class="px-6 py-4 whitespace-nowrap">\n                <div class="text-sm text-gray-900">{{ employee.department }}</div>\n              </td>\n              <td class="px-6 py-4 whitespace-nowrap">\n                <div class="text-sm text-gray-900">{{ employee.position }}</div>\n              </td>\n              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">\n                <button (click)="editEmployee(employee)" \n                        class="text-indigo-600 hover:text-indigo-900 mr-4">\n                  Edit\n                </button>\n                <button (click)="deleteEmployee(employee.id)" \n                        class="text-red-600 hover:text-red-900">\n                  Delete\n                </button>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n  </div>\n\n  <!-- Quick Stats -->\n  <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">\n    <div class="bg-white p-6 rounded-lg shadow border">\n      <div class="flex items-center">\n        <div class="flex-shrink-0">\n          <i class="fas fa-users text-blue-500 text-2xl"></i>\n        </div>\n        <div class="ml-4">\n          <div class="text-2xl font-bold text-gray-900">{{ employees.length }}</div>\n          <div class="text-sm text-gray-500">Total Employees</div>\n        </div>\n      </div>\n    </div>\n    \n    <div class="bg-white p-6 rounded-lg shadow border">\n      <div class="flex items-center">\n        <div class="flex-shrink-0">\n          <i class="fas fa-building text-green-500 text-2xl"></i>\n        </div>\n        <div class="ml-4">\n          <div class="text-2xl font-bold text-gray-900">3</div>\n          <div class="text-sm text-gray-500">Departments</div>\n        </div>\n      </div>\n    </div>\n    \n    <div class="bg-white p-6 rounded-lg shadow border">\n      <div class="flex items-center">\n        <div class="flex-shrink-0">\n          <i class="fas fa-user-plus text-purple-500 text-2xl"></i>\n        </div>\n        <div class="ml-4">\n          <div class="text-2xl font-bold text-gray-900">2</div>\n          <div class="text-sm text-gray-500">New This Month</div>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmployeeManagement, { className: "EmployeeManagement", filePath: "src/components/employee-management/employee-management.ts", lineNumber: 11 });
})();
export {
  EmployeeManagement
};
//# sourceMappingURL=chunk-4PZAWEG5.js.map
