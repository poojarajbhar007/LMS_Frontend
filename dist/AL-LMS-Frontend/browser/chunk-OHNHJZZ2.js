import {
  AddEmployee
} from "./chunk-NH3VKORD.js";
import "./chunk-7D4FL3FW.js";
import {
  Profile
} from "./chunk-BYMFPWEC.js";
import {
  EmployeeManagement
} from "./chunk-AAA73L7X.js";
import {
  FetchResource
} from "./chunk-VUWUA2CK.js";
import {
  ToastrService
} from "./chunk-L4RZCYHK.js";
import "./chunk-NIQOFRBQ.js";
import {
  CommonModule,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgIf,
  NgModel
} from "./chunk-CI7BXLH4.js";
import {
  Component,
  ViewChild,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-IMQZYDDY.js";

// src/components/employee-management/employee-management.ts
var _forTrack0 = ($index, $item) => $item.employee_id;
function EmployeeManagement_For_46_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 36);
  }
}
function EmployeeManagement_For_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 27)(1, "td", 30)(2, "div", 31)(3, "div", 32)(4, "div", 33);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 34)(7, "div", 35);
    \u0275\u0275text(8);
    \u0275\u0275conditionalCreate(9, EmployeeManagement_For_46_Conditional_9_Template, 1, 0, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 37);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "td", 38);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 39)(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 40);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 41);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 42)(22, "button", 43);
    \u0275\u0275listener("click", function EmployeeManagement_For_46_Template_button_click_22_listener() {
      const employee_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewEmployee(employee_r2.employee_id));
    });
    \u0275\u0275element(23, "i", 44);
    \u0275\u0275text(24, " View ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const employee_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.getInitials(employee_r2.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", employee_r2.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(employee_r2.email_verified_at ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(employee_r2.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(employee_r2.employee_id);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("status-badge status-" + employee_r2.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", employee_r2.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(employee_r2.designation);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(employee_r2.joining_date));
  }
}
function EmployeeManagement_app_add_employee_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-add-employee", 45);
    \u0275\u0275listener("close", function EmployeeManagement_app_add_employee_47_Template_app_add_employee_close_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeAddEmployeeModal());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("open", ctx_r2.showAddEmployeeModal)("employeeData", ctx_r2.selectedEmployeeForEdit)("mode", ctx_r2.addEmployeeMode);
  }
}
function EmployeeManagement_app_profile_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-profile", 46);
    \u0275\u0275listener("close", function EmployeeManagement_app_profile_48_Template_app_profile_close_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeProfileModal());
    })("editEmployee", function EmployeeManagement_app_profile_48_Template_app_profile_editEmployee_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openEditEmployeeFromProfile($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("open", ctx_r2.showProfileModal)("employeeData", ctx_r2.selectedEmployee());
  }
}
var EmployeeManagement2 = class _EmployeeManagement {
  toastr;
  fetchResource;
  employeeService;
  searchTerm = "";
  employees = signal([]);
  filteredEmployees = signal([]);
  showAddEmployeeModal = false;
  showProfileModal = false;
  selectedEmployeeForEdit = null;
  addEmployeeMode = "add";
  profileComponent;
  selectedEmployee = signal(null);
  constructor(toastr, fetchResource, employeeService) {
    this.toastr = toastr;
    this.fetchResource = fetchResource;
    this.employeeService = employeeService;
  }
  async ngOnInit() {
    await this.loadEmployees();
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.filteredEmployees.set([...this.employees()]);
    });
  }
  async loadEmployees() {
    try {
      const result = await this.fetchResource.fetch(this.employeeService.getAllEmployees());
      if (result !== null && result !== void 0) {
        this.filteredEmployees.set(result.employees);
        return;
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === "object" && error.message) {
          this.toastr.error(error.message, "Error");
        } else {
          this.toastr.error("Failed to load employees", "Error");
        }
        return;
      }
    } catch (error) {
      this.toastr.error("Failed to load employees", "Error");
      return;
    }
  }
  onSearch() {
    if (!this.searchTerm.trim()) {
      this.filteredEmployees.set([...this.employees()]);
      return;
    }
    const searchLower = this.searchTerm.toLowerCase();
    this.filteredEmployees.set(this.employees().filter((employee) => employee.name.toLowerCase().includes(searchLower) || employee.email.toLowerCase().includes(searchLower) || employee.employee_id.toLowerCase().includes(searchLower) || employee.designation.toLowerCase().includes(searchLower)));
  }
  async viewEmployee(employee_id) {
    this.selectedEmployee.set(null);
    this.showProfileModal = true;
    try {
      const result = await this.fetchResource.fetch(this.employeeService.getEmployeeById(employee_id));
      if (result && result.employee) {
        this.selectedEmployee.set(result.employee);
      } else {
        this.toastr.error("Employee not found", "Error");
        this.showProfileModal = false;
      }
    } catch (error) {
      this.toastr.error("Employee not found", "Error");
      this.showProfileModal = false;
    }
  }
  openEditEmployeeFromProfile(employeeData) {
    this.closeProfileModal();
    this.selectedEmployeeForEdit = employeeData;
    this.addEmployeeMode = "edit";
    this.showAddEmployeeModal = true;
  }
  addNewEmployee() {
    this.selectedEmployeeForEdit = null;
    this.addEmployeeMode = "add";
    this.showAddEmployeeModal = true;
  }
  closeAddEmployeeModal() {
    this.showAddEmployeeModal = false;
    this.selectedEmployeeForEdit = null;
    this.addEmployeeMode = "add";
  }
  onEmailSettings() {
    this.toastr.info("Email Settings feature clicked", "Info");
  }
  onBulkUpload() {
    this.showProfileModal = true;
  }
  closeProfileModal() {
    this.showProfileModal = false;
  }
  editEmployee(employee) {
    console.log("Edit employee:", employee);
  }
  deleteEmployee(employeeId) {
    console.log("Delete employee:", employeeId);
  }
  getInitials(name) {
    return name.split(" ").map((word) => word.charAt(0)).join("").toUpperCase().substring(0, 2);
  }
  formatDate(dateString) {
    if (!dateString)
      return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric"
    });
  }
  static \u0275fac = function EmployeeManagement_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmployeeManagement)(\u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(EmployeeManagement));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmployeeManagement, selectors: [["app-employee-management"]], viewQuery: function EmployeeManagement_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(Profile, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.profileComponent = _t.first);
    }
  }, decls: 49, vars: 3, consts: [[1, "employee-management-container"], [1, "flex", "items-center", "justify-between", "mt-4", "pb-4"], [1, "text-3xl", "font-bold", 2, "color", "#FF0000"], [1, "flex", "gap-2"], [1, "px-4", "py-2", "bg-white", "border", "rounded", "shadow", "flex", "items-center", "gap-2", "text-gray-700", "font-semibold", 3, "click"], [1, "fas", "fa-upload"], [1, "px-4", "py-2", "bg-red-600", "text-white", "rounded", "shadow", "flex", "items-center", "gap-2", "font-semibold", 3, "click"], [1, "fas", "fa-plus-circle"], [1, "p-4", "border-2", "border-[#c2b6b6]", 2, "border-radius", "20px"], [1, "header-section"], [1, "title-section"], [1, "page-title"], [1, "search-filter-section"], [1, "search-box"], [1, "fas", "fa-search", "search-icon"], ["type", "text", "placeholder", "Search employees...", 1, "search-input", 3, "ngModelChange", "input", "ngModel"], [1, "filter-btn"], [1, "fas", "fa-filter"], [1, "table-container"], [1, "employee-table-scroll"], [1, "employee-table"], [1, "col-employee"], [1, "col-id"], [1, "col-status"], [1, "col-role"], [1, "col-date"], [1, "col-action"], [1, "employee-row"], [3, "open", "employeeData", "mode", "close", 4, "ngIf"], [3, "open", "employeeData", "close", "editEmployee", 4, "ngIf"], [1, "employee-cell"], [1, "employee-info"], [1, "avatar"], [1, "avatar-placeholder"], [1, "employee-details"], [1, "employee-name"], [1, "fas", "fa-check-circle", "verified-icon"], [1, "employee-email"], [1, "id-cell"], [1, "status-cell"], [1, "role-cell"], [1, "date-cell"], [1, "action-cell"], [1, "view-btn", 3, "click"], [1, "fas", "fa-eye"], [3, "close", "open", "employeeData", "mode"], [3, "close", "editEmployee", "open", "employeeData"]], template: function EmployeeManagement_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "Employee Management");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 3)(6, "button", 4);
      \u0275\u0275listener("click", function EmployeeManagement_Template_button_click_6_listener() {
        return ctx.onEmailSettings();
      });
      \u0275\u0275element(7, "i", 5);
      \u0275\u0275text(8, " Email Settings ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "button", 6);
      \u0275\u0275listener("click", function EmployeeManagement_Template_button_click_9_listener() {
        return ctx.addNewEmployee();
      });
      \u0275\u0275element(10, "i", 7);
      \u0275\u0275text(11, " Add New Employee ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "button", 4);
      \u0275\u0275listener("click", function EmployeeManagement_Template_button_click_12_listener() {
        return ctx.onBulkUpload();
      });
      \u0275\u0275element(13, "i", 5);
      \u0275\u0275text(14, " Bulk Upload ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(15, "div", 8)(16, "div", 9)(17, "div", 10)(18, "h1", 11);
      \u0275\u0275text(19, "All Employees");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 12)(21, "div", 13);
      \u0275\u0275element(22, "i", 14);
      \u0275\u0275elementStart(23, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function EmployeeManagement_Template_input_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return $event;
      });
      \u0275\u0275listener("input", function EmployeeManagement_Template_input_input_23_listener() {
        return ctx.onSearch();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "button", 16);
      \u0275\u0275element(25, "i", 17);
      \u0275\u0275text(26, " Filter ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "div", 18)(28, "div", 19)(29, "table", 20)(30, "thead")(31, "tr")(32, "th", 21);
      \u0275\u0275text(33, "Employee");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "th", 22);
      \u0275\u0275text(35, "Employee ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "th", 23);
      \u0275\u0275text(37, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "th", 24);
      \u0275\u0275text(39, "Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "th", 25);
      \u0275\u0275text(41, "Joining Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "th", 26);
      \u0275\u0275text(43, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(44, "tbody");
      \u0275\u0275repeaterCreate(45, EmployeeManagement_For_46_Template, 25, 10, "tr", 27, _forTrack0);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(47, EmployeeManagement_app_add_employee_47_Template, 1, 3, "app-add-employee", 28)(48, EmployeeManagement_app_profile_48_Template, 1, 2, "app-profile", 29);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(23);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(22);
      \u0275\u0275repeater(ctx.filteredEmployees());
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.showAddEmployeeModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showProfileModal);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, AddEmployee, Profile], styles: ['\n\n.employee-management-container[_ngcontent-%COMP%] {\n  padding: 40px;\n  background-color: #fafafa;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n}\n.header-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 30px;\n}\n.title-section[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.page-title[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 600;\n  color: #1a1a1a;\n  margin: 0;\n  margin-bottom: 8px;\n  line-height: 1.2;\n}\n.page-description[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #6b7280;\n  margin: 0;\n  font-weight: 400;\n}\n.search-filter-section[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.search-box[_ngcontent-%COMP%] {\n  position: relative;\n  width: 320px;\n}\n.search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px 16px 12px 45px;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  font-size: 14px;\n  background-color: white;\n  transition: border-color 0.2s ease;\n  outline: none;\n}\n.search-input[_ngcontent-%COMP%]:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: #9ca3af;\n}\n.search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 16px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #9ca3af;\n  font-size: 14px;\n}\n.filter-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background-color: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  font-size: 14px;\n  color: #374151;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  font-weight: 500;\n}\n.filter-btn[_ngcontent-%COMP%]:hover {\n  background-color: #f9fafb;\n  border-color: #d1d5db;\n}\n.filter-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.table-container[_ngcontent-%COMP%] {\n  background-color: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.employee-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.employee-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background-color: #f9fafb;\n}\n.employee-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  text-align: left;\n  font-size: 12px;\n  font-weight: 600;\n  color: #6b7280;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  border-bottom: 1px solid #e5e7eb;\n}\n.employee-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #f3f4f6;\n  transition: background-color 0.15s ease;\n}\n.employee-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: #f9fafb;\n}\n.employee-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.employee-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  vertical-align: middle;\n}\n.employee-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n}\n.avatar-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  background-color: #e5e7eb;\n  border: 2px solid #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.employee-details[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.employee-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: #1f2937;\n  margin-bottom: 2px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.verified-icon[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 12px;\n}\n.employee-email[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #6b7280;\n}\n.id-cell[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: #374151;\n}\n.status-cell[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: capitalize;\n}\n.status-active[_ngcontent-%COMP%] {\n  background-color: #dcfce7;\n  color: #166534;\n}\n.status-deactivated[_ngcontent-%COMP%] {\n  background-color: #fef2f2;\n  color: #dc2626;\n}\n.role-cell[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #374151;\n  font-weight: 500;\n}\n.date-cell[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6b7280;\n}\n.action-cell[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.view-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background-color: #ef4444;\n  color: white;\n  border: none;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 0.2s ease;\n}\n.view-btn[_ngcontent-%COMP%]:hover {\n  background-color: #dc2626;\n}\n.view-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.col-employee[_ngcontent-%COMP%] {\n  width: 25%;\n}\n.col-id[_ngcontent-%COMP%] {\n  width: 15%;\n}\n.col-status[_ngcontent-%COMP%] {\n  width: 12%;\n}\n.col-role[_ngcontent-%COMP%] {\n  width: 18%;\n}\n.col-date[_ngcontent-%COMP%] {\n  width: 15%;\n}\n.col-action[_ngcontent-%COMP%] {\n  width: 15%;\n}\n@media (max-width: 1024px) {\n  .employee-management-container[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .header-section[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 20px;\n    align-items: stretch;\n  }\n  .search-filter-section[_ngcontent-%COMP%] {\n    justify-content: flex-end;\n  }\n  .search-box[_ngcontent-%COMP%] {\n    width: 280px;\n  }\n}\n@media (max-width: 768px) {\n  .page-title[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .search-filter-section[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 12px;\n  }\n  .search-box[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .table-container[_ngcontent-%COMP%] {\n    overflow-x: auto;\n  }\n  .employee-table[_ngcontent-%COMP%] {\n    min-width: 700px;\n  }\n  .employee-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   .employee-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    padding: 12px 16px;\n  }\n  .employee-info[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n  .avatar[_ngcontent-%COMP%] {\n    width: 32px;\n    height: 32px;\n  }\n}\n.employee-table-scroll[_ngcontent-%COMP%] {\n  max-height: 60vh;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.employee-table-scroll[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 0px;\n  background: transparent;\n}\n.employee-table-scroll[_ngcontent-%COMP%] {\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.p-4.border-2[_ngcontent-%COMP%] {\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.10), 0 1.5px 4px rgba(0, 0, 0, 0.08);\n}\n/*# sourceMappingURL=employee-management.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmployeeManagement2, [{
    type: Component,
    args: [{ selector: "app-employee-management", imports: [CommonModule, FormsModule, AddEmployee, Profile], standalone: true, template: `<div class="employee-management-container">

  <div class="flex items-center justify-between mt-4 pb-4">
    <div>
      <h1 class="text-3xl font-bold" style="color: #FF0000;">Employee Management</h1>
    </div>
    <div class="flex gap-2">
      <button class="px-4 py-2 bg-white border rounded shadow flex items-center gap-2 text-gray-700 font-semibold" (click)="onEmailSettings()">
        <i class="fas fa-upload"></i> Email Settings
      </button>
      <button class="px-4 py-2 bg-red-600 text-white rounded shadow flex items-center gap-2 font-semibold" (click)="addNewEmployee()">
        <i class="fas fa-plus-circle"></i> Add New Employee
      </button>
      <button class="px-4 py-2 bg-white border rounded shadow flex items-center gap-2 text-gray-700 font-semibold" (click)="onBulkUpload()">
        <i class="fas fa-upload"></i> Bulk Upload
      </button>
    </div>
  </div>

  <div class="p-4 border-2 border-[#c2b6b6]" style="border-radius: 20px;">
    <div class="header-section">
      <div class="title-section">
        <h1 class="page-title">All Employees</h1>
      </div>
      
      <div class="search-filter-section">
        <div class="search-box">
          <i class="fas fa-search search-icon"></i>
          <input 
            type="text" 
            placeholder="Search employees..." 
            [(ngModel)]="searchTerm"
            (input)="onSearch()"
            class="search-input">
        </div>
        <button class="filter-btn">
          <i class="fas fa-filter"></i>
          Filter
        </button>
      </div>
    </div>
  
    <div class="table-container">
      <div class="employee-table-scroll">
        <table class="employee-table">
          <thead>
            <tr>
              <th class="col-employee">Employee</th>
              <th class="col-id">Employee ID</th>
              <th class="col-status">Status</th>
              <th class="col-role">Role</th>
              <th class="col-date">Joining Date</th>
              <th class="col-action">Action</th>
            </tr>
          </thead>
          <tbody>
            @for (employee of filteredEmployees(); track employee.employee_id) {
              <tr class="employee-row">
                <td class="employee-cell">
                  <div class="employee-info">
                    <div class="avatar">
                      <div class="avatar-placeholder">
                        {{ getInitials(employee.name) }}
                      </div>
                    </div>
                    <div class="employee-details">
                      <div class="employee-name">
                        {{ employee.name }}
                        @if (employee.email_verified_at) {
                          <i class="fas fa-check-circle verified-icon"></i>
                        }
                      </div>
                      <div class="employee-email">{{ employee.email }}</div>
                    </div>
                  </div>
                </td>
                <td class="id-cell">{{ employee.employee_id }}</td>
                <td class="status-cell">
                  <span [class]="'status-badge status-' + employee.status.toLowerCase()">
                    {{ employee.status }}
                  </span>
                </td>
                
                <td class="role-cell">{{ employee.designation }}</td>
                
                <td class="date-cell">{{ formatDate(employee.joining_date) }}</td>
  
                <td class="action-cell">
                  <button (click)="viewEmployee(employee.employee_id)" class="view-btn">
                    <i class="fas fa-eye"></i>
                    View
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  </div>


  <app-add-employee *ngIf="showAddEmployeeModal" [open]="showAddEmployeeModal" [employeeData]="selectedEmployeeForEdit" [mode]="addEmployeeMode" (close)="closeAddEmployeeModal()"></app-add-employee>
  <app-profile *ngIf="showProfileModal" [open]="showProfileModal" [employeeData]="selectedEmployee()" (close)="closeProfileModal()" (editEmployee)="openEditEmployeeFromProfile($event)"></app-profile>
</div>
`, styles: ['/* src/components/employee-management/employee-management.css */\n.employee-management-container {\n  padding: 40px;\n  background-color: #fafafa;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n}\n.header-section {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 30px;\n}\n.title-section {\n  flex: 1;\n}\n.page-title {\n  font-size: 32px;\n  font-weight: 600;\n  color: #1a1a1a;\n  margin: 0;\n  margin-bottom: 8px;\n  line-height: 1.2;\n}\n.page-description {\n  font-size: 16px;\n  color: #6b7280;\n  margin: 0;\n  font-weight: 400;\n}\n.search-filter-section {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.search-box {\n  position: relative;\n  width: 320px;\n}\n.search-input {\n  width: 100%;\n  padding: 12px 16px 12px 45px;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  font-size: 14px;\n  background-color: white;\n  transition: border-color 0.2s ease;\n  outline: none;\n}\n.search-input:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);\n}\n.search-input::placeholder {\n  color: #9ca3af;\n}\n.search-icon {\n  position: absolute;\n  left: 16px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #9ca3af;\n  font-size: 14px;\n}\n.filter-btn {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background-color: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  font-size: 14px;\n  color: #374151;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  font-weight: 500;\n}\n.filter-btn:hover {\n  background-color: #f9fafb;\n  border-color: #d1d5db;\n}\n.filter-btn i {\n  font-size: 13px;\n}\n.table-container {\n  background-color: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.employee-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.employee-table thead {\n  background-color: #f9fafb;\n}\n.employee-table th {\n  padding: 16px 24px;\n  text-align: left;\n  font-size: 12px;\n  font-weight: 600;\n  color: #6b7280;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  border-bottom: 1px solid #e5e7eb;\n}\n.employee-table tbody tr {\n  border-bottom: 1px solid #f3f4f6;\n  transition: background-color 0.15s ease;\n}\n.employee-table tbody tr:hover {\n  background-color: #f9fafb;\n}\n.employee-table tbody tr:last-child {\n  border-bottom: none;\n}\n.employee-table td {\n  padding: 20px 24px;\n  vertical-align: middle;\n}\n.employee-info {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.avatar {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n}\n.avatar-placeholder {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  background-color: #e5e7eb;\n  border: 2px solid #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.employee-details {\n  flex: 1;\n}\n.employee-name {\n  font-size: 14px;\n  font-weight: 600;\n  color: #1f2937;\n  margin-bottom: 2px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.verified-icon {\n  color: #f59e0b;\n  font-size: 12px;\n}\n.employee-email {\n  font-size: 13px;\n  color: #6b7280;\n}\n.id-cell {\n  font-size: 14px;\n  font-weight: 500;\n  color: #374151;\n}\n.status-cell {\n  font-size: 14px;\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: capitalize;\n}\n.status-active {\n  background-color: #dcfce7;\n  color: #166534;\n}\n.status-deactivated {\n  background-color: #fef2f2;\n  color: #dc2626;\n}\n.role-cell {\n  font-size: 14px;\n  color: #374151;\n  font-weight: 500;\n}\n.date-cell {\n  font-size: 14px;\n  color: #6b7280;\n}\n.action-cell {\n  font-size: 14px;\n}\n.view-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background-color: #ef4444;\n  color: white;\n  border: none;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 0.2s ease;\n}\n.view-btn:hover {\n  background-color: #dc2626;\n}\n.view-btn i {\n  font-size: 11px;\n}\n.col-employee {\n  width: 25%;\n}\n.col-id {\n  width: 15%;\n}\n.col-status {\n  width: 12%;\n}\n.col-role {\n  width: 18%;\n}\n.col-date {\n  width: 15%;\n}\n.col-action {\n  width: 15%;\n}\n@media (max-width: 1024px) {\n  .employee-management-container {\n    padding: 20px;\n  }\n  .header-section {\n    flex-direction: column;\n    gap: 20px;\n    align-items: stretch;\n  }\n  .search-filter-section {\n    justify-content: flex-end;\n  }\n  .search-box {\n    width: 280px;\n  }\n}\n@media (max-width: 768px) {\n  .page-title {\n    font-size: 24px;\n  }\n  .search-filter-section {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 12px;\n  }\n  .search-box {\n    width: 100%;\n  }\n  .table-container {\n    overflow-x: auto;\n  }\n  .employee-table {\n    min-width: 700px;\n  }\n  .employee-table th,\n  .employee-table td {\n    padding: 12px 16px;\n  }\n  .employee-info {\n    gap: 8px;\n  }\n  .avatar {\n    width: 32px;\n    height: 32px;\n  }\n}\n.employee-table-scroll {\n  max-height: 60vh;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.employee-table-scroll::-webkit-scrollbar {\n  width: 0px;\n  background: transparent;\n}\n.employee-table-scroll {\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.p-4.border-2 {\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.10), 0 1.5px 4px rgba(0, 0, 0, 0.08);\n}\n/*# sourceMappingURL=employee-management.css.map */\n'] }]
  }], () => [{ type: ToastrService }, { type: FetchResource }, { type: EmployeeManagement }], { profileComponent: [{
    type: ViewChild,
    args: [Profile]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmployeeManagement2, { className: "EmployeeManagement", filePath: "src/components/employee-management/employee-management.ts", lineNumber: 18 });
})();
export {
  EmployeeManagement2 as EmployeeManagement
};
//# sourceMappingURL=chunk-OHNHJZZ2.js.map
