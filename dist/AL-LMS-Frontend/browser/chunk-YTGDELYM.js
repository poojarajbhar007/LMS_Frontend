import {
  Role
} from "./chunk-WIQJWY42.js";
import {
  FetchResource,
  apiResponseHandler
} from "./chunk-3K47ZHXT.js";
import {
  ASSIGN_ADMIN,
  Get_USERS_BY_ROLE,
  REMOVE_ADMIN
} from "./chunk-JZXJ4XA6.js";
import {
  ToastrService
} from "./chunk-YZKQBCFX.js";
import "./chunk-R3EPSYKJ.js";
import {
  HttpClient
} from "./chunk-NTXSY4GD.js";
import "./chunk-NIQOFRBQ.js";
import {
  CheckboxControlValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-VPLOUCWB.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-WFZDCTH6.js";
import {
  Component,
  Injectable,
  __spreadProps,
  __spreadValues,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-B4KHZMIM.js";

// src/shared/services/core-services/admin-management.ts
var AdminManagement = class _AdminManagement {
  http;
  constructor(http) {
    this.http = http;
  }
  // Method to get users by role
  getUserByRole(role) {
    const url = `${Get_USERS_BY_ROLE}${role}`;
    return this.http.get(url).pipe(apiResponseHandler());
  }
  // Method to assign admin roles to users
  assignAdminRoles(userIds) {
    const url = ASSIGN_ADMIN;
    const payload = { user_ids: userIds };
    return this.http.post(url, payload).pipe(apiResponseHandler());
  }
  // Method to remove admin role from a user
  removeAdminRole(userId) {
    const url = `${REMOVE_ADMIN}${userId}`;
    return this.http.post(url, null).pipe(apiResponseHandler());
  }
  static \u0275fac = function AdminManagement_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminManagement)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminManagement, factory: _AdminManagement.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminManagement, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/components/admin-management/admin-management.ts
var _c0 = () => ({ standalone: true });
function AdminManagement_tr_40_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(user_r1.role);
  }
}
function AdminManagement_tr_40_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function AdminManagement_tr_40_button_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const user_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.revokeAdmin(user_r1.id));
    });
    \u0275\u0275text(1, " Revoke ");
    \u0275\u0275elementEnd();
  }
}
function AdminManagement_tr_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 36)(1, "td", 37)(2, "button", 38)(3, "div", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div");
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "div", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10, "Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275template(12, AdminManagement_tr_40_span_12_Template, 2, 1, "span", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275template(14, AdminManagement_tr_40_button_14_Template, 2, 0, "button", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const user_r1 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.getInitials(user_r1.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r1.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r1.email, " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", user_r1.isAdmin);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", user_r1.isAdmin);
  }
}
function AdminManagement_div_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "button", 46)(2, "div", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "div", 40);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "label", 47)(9, "input", 48);
    \u0275\u0275twoWayListener("ngModelChange", function AdminManagement_div_57_Template_input_ngModelChange_9_listener($event) {
      const user_r5 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(user_r5.isAdmin, $event) || (user_r5.isAdmin = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function AdminManagement_div_57_Template_input_change_9_listener() {
      const user_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onToggle(user_r5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "div", 49)(11, "div", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const user_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.getInitials(user_r5.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r5.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r5.email);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", user_r5.isAdmin);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(5, _c0));
  }
}
function AdminManagement_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span")(2, "small");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r2.selectedCount, " employees selected for admin assignment");
  }
}
var AdminManagement2 = class _AdminManagement {
  toastr;
  AdminService;
  fetchResource;
  // define variables
  selectedUserIds = [];
  checked = false;
  adminUsers = signal([]);
  Employees = signal([]);
  selectedCount = 0;
  constructor(toastr, AdminService, fetchResource) {
    this.toastr = toastr;
    this.AdminService = AdminService;
    this.fetchResource = fetchResource;
  }
  // Methods 
  async ngOnInit() {
    this.displayAdminUsers();
  }
  // Method to load users based on role
  async loadUsers(role) {
    try {
      const result = await this.fetchResource.fetch(this.AdminService.getUserByRole(role));
      if (result !== null && result !== void 0) {
        const users = (result.users || []).map((user) => __spreadProps(__spreadValues({}, user), {
          isAdmin: user.role.toLowerCase() === Role.Admin.toLowerCase()
        }));
        return users;
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === "object" && error.message) {
          this.toastr.error(error.message, "Error");
        }
        return [];
      }
    } catch (error) {
      this.toastr.error("Failed to load employees", "Error");
      return [];
    }
  }
  // Method to display admin users
  async displayAdminUsers() {
    const users = await this.loadUsers(Role.Admin);
    this.adminUsers.set(users);
  }
  // Method to display non-admin users
  async displayNonAdminUsers() {
    const users = await this.loadUsers(Role.Employee);
    this.Employees.set(users);
  }
  // Method to get initials from the user's name
  getInitials(name) {
    return name.split(" ").map((word) => word.charAt(0)).join("").toUpperCase().substring(0, 2);
  }
  // Method to toggle admin status of a user
  onToggle(user) {
    if (user.isAdmin) {
      this.selectedCount++;
      if (!this.selectedUserIds.includes(user.id)) {
        this.selectedUserIds.push(user.id);
      }
    } else {
      this.selectedCount--;
      this.selectedUserIds = this.selectedUserIds.filter((id) => id !== user.id);
    }
  }
  // Method to assign admin roles to selected users
  assignAdmin() {
    this.AdminService.assignAdminRoles(this.selectedUserIds).subscribe({
      next: (response) => {
        this.toastr.success(response.message, "Success", {
          timeOut: 3e3,
          positionClass: "toast-bottom-right",
          progressBar: true,
          closeButton: true
        });
        this.selectedUserIds = [];
        this.selectedCount = 0;
        this.displayNonAdminUsers();
        this.displayAdminUsers();
      },
      error: (err) => {
        this.toastr.error(err.error.message || "Failed to assign admin roles", "Error", {
          timeOut: 3e3,
          positionClass: "toast-bottom-right",
          progressBar: true,
          closeButton: true
        });
      }
    });
  }
  // Method to revoke admin role from a user
  revokeAdmin(userId) {
    this.AdminService.removeAdminRole(userId).subscribe({
      next: (response) => {
        this.toastr.success(response.message, "Success", {
          timeOut: 3e3,
          positionClass: "toast-bottom-right",
          progressBar: true,
          closeButton: true
        });
        this.displayAdminUsers();
      }
    });
  }
  static \u0275fac = function AdminManagement_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminManagement)(\u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(AdminManagement), \u0275\u0275directiveInject(FetchResource));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminManagement, selectors: [["app-admin-management"]], decls: 64, vars: 3, consts: [[1, "admin-management-container", "px-10", "py-2"], [1, "flex", "items-center", "justify-between", "pb-2"], [1, "text-3xl", "font-bold", "mb-0", 2, "color", "#ff1916"], [1, "text-[#6b7280]"], [1, "mb-3", "d-flex", "gap-2"], ["data-bs-toggle", "modal", "data-bs-target", "#AssignAdminModal", 1, "px-2", "py-2", "border", "rounded", "bg-light", "d-flex", "align-items-center", "gap-2", "text-dark", "fw-bold", "fs-6", 3, "click"], ["src", "../../assets/images/adminDashboardIcons/person_add.svg", "alt", ""], [1, "px-4", "py-4", "border", "border-secondary", "bg-white", 2, "border-radius", "20px", "height", "70vh"], [1, "d-flex", "align-items-center", "justify-content-between", "flex-wrap", "mb-4", "gap-3"], [1, "h4", "mb-1"], [1, "text-muted", "mb-0"], [1, "d-flex", "flex-nowrap", "align-items-center", "gap-2", "w-100", 2, "max-width", "30vw"], [1, "input-group", "flex-grow-1"], [1, "input-group-text", "bg-white", "border-end-0"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search admin...", 1, "form-control", "border-start-0"], [1, "btn", "btn-light", "d-flex", "align-items-center", "gap-2", "flex-shrink-0"], ["src", "../../assets/images/filter_alt.svg", "alt", "Filter", "width", "16", "height", "16", 1, "img-fluid"], [1, "fw-semibold"], [1, "table-responsive", "scrollable-content", "overflow-auto", "max-h-[55vh]"], [1, "table", "rounded"], [1, "text-secondary"], ["class", "align-middle", 4, "ngFor", "ngForOf"], ["id", "AssignAdminModal", "tabindex", "-1", "aria-labelledby", "exampleModalLabel", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog", "modal-dialog-centered", "modal-content-scrollable"], [1, "modal-content", "position-relative"], [1, "modal-body"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn-close", "position-absolute", "top-0", "end-0", "m-3"], [1, "input-group-text", "bg-light", "border-end-0"], ["type", "text", "placeholder", "Search by name, email, or department....", 1, "form-control", "border-start-0"], [1, "scrollable-content", "max-h-[60vh]", "overflow-auto"], ["class", "mt-3 border p-2 rounded d-flex align-items-center gap-2", 4, "ngFor", "ngForOf"], ["class", "mt-3 mb-3 text-danger rounded py-1 px-2", "style", "background-color: #fcdada", 4, "ngIf"], [1, "modal-footer", "mt-3"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-secondary"], ["type", "button", 1, "btn", "btn-danger", 3, "click"], [1, "align-middle"], [1, "d-flex", "align-items-center", "gap-2"], ["aria-label", "View profile", 1, "w-8", "h-8", "bg-light", "rounded-circle", "transition-colors", "relative"], [1, "avatar-placeholder"], [2, "font-size", "smaller", "color", "gray"], ["class", "badge rounded-pill border border-danger text-danger px-3 py-1 me-2", 4, "ngIf"], ["style", "background-color: #ef4444;", "class", "btn btn-sm text-white ", "title", "Remove admin privileges from this user", 3, "click", 4, "ngIf"], [1, "badge", "rounded-pill", "border", "border-danger", "text-danger", "px-3", "py-1", "me-2"], ["title", "Remove admin privileges from this user", 1, "btn", "btn-sm", "text-white", 2, "background-color", "#ef4444", 3, "click"], [1, "mt-3", "border", "p-2", "rounded", "d-flex", "align-items-center", "gap-2"], ["aria-label", "View profile", 1, "btn", "p-0", "rounded-circle", 2, "width", "32px", "height", "32px", "background-color", "rgb(237, 237, 237)"], [1, "toggle-switch", "d-inline-block", "position-relative", "ms-auto"], ["type", "checkbox", 1, "d-none", 3, "ngModelChange", "change", "ngModel", "ngModelOptions"], [1, "toggle-switch-background", "position-absolute", "top-0", "start-0", "w-100", "h-100", "rounded-pill"], [1, "toggle-switch-handle", "position-absolute", "bg-white", "rounded-circle", "shadow"], [1, "mt-3", "mb-3", "text-danger", "rounded", "py-1", "px-2", 2, "background-color", "#fcdada"]], template: function AdminManagement_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
      \u0275\u0275text(4, " Admin Management ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, " Manage administrative access and permissions for your organization ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 4)(8, "button", 5);
      \u0275\u0275listener("click", function AdminManagement_Template_button_click_8_listener() {
        return ctx.displayNonAdminUsers();
      });
      \u0275\u0275element(9, "img", 6);
      \u0275\u0275text(10, "Assign Admin ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "div")(14, "h1", 9);
      \u0275\u0275text(15, "Admin List");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "p", 10);
      \u0275\u0275text(17, "A list of all admins in the system.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 11)(19, "div", 12)(20, "span", 13);
      \u0275\u0275element(21, "i", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275element(22, "input", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "button", 16);
      \u0275\u0275element(24, "img", 17);
      \u0275\u0275elementStart(25, "span", 18);
      \u0275\u0275text(26, "Filter");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(27, "div", 19)(28, "table", 20)(29, "thead")(30, "tr")(31, "th", 21);
      \u0275\u0275text(32, "Name & Email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "th", 21);
      \u0275\u0275text(34, "Department");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "th", 21);
      \u0275\u0275text(36, "Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "th", 21);
      \u0275\u0275text(38, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(39, "tbody");
      \u0275\u0275template(40, AdminManagement_tr_40_Template, 15, 5, "tr", 22);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(41, "div", 23)(42, "div", 24)(43, "div", 25)(44, "div", 26);
      \u0275\u0275element(45, "button", 27);
      \u0275\u0275elementStart(46, "form")(47, "div")(48, "h2", 2);
      \u0275\u0275text(49, " Assign Admin Access ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "p", 3);
      \u0275\u0275text(51, " Assign admin access by selecting the profile ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "div", 12)(53, "span", 28);
      \u0275\u0275element(54, "i", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275element(55, "input", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "div", 30);
      \u0275\u0275template(57, AdminManagement_div_57_Template, 12, 6, "div", 31);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(58, AdminManagement_div_58_Template, 4, 1, "div", 32);
      \u0275\u0275elementStart(59, "div", 33)(60, "button", 34);
      \u0275\u0275text(61, " Cancel ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "button", 35);
      \u0275\u0275listener("click", function AdminManagement_Template_button_click_62_listener() {
        return ctx.assignAdmin();
      });
      \u0275\u0275text(63, " Assign Admin ");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(40);
      \u0275\u0275property("ngForOf", ctx.adminUsers());
      \u0275\u0275advance(17);
      \u0275\u0275property("ngForOf", ctx.Employees());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedCount > 0);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, CommonModule, NgForOf, NgIf], styles: ["\n\n.toggle-switch[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: relative;\n  width: 3rem;\n  height: 1.3rem;\n  cursor: pointer;\n}\n.toggle-switch-handle[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1.1rem;\n  height: 1.1rem;\n  top: 0.1rem;\n  left: 0.1rem;\n  background-color: white;\n  border-radius: 50%;\n  transition: transform 0.3s ease-in-out;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.toggle-switch-background[_ngcontent-%COMP%] {\n  background-color: #ddd;\n  box-shadow: inset 0 0 0 0.125rem #ccc;\n  transition: background-color 0.3s ease-in-out;\n}\n.toggle-switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked    + .toggle-switch-background[_ngcontent-%COMP%] {\n  background-color: #ef4444;\n  box-shadow: inset 0 0 0 0.125rem #ef4444;\n}\n.toggle-switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked    + .toggle-switch-background[_ngcontent-%COMP%]    + .toggle-switch-handle[_ngcontent-%COMP%] {\n  transform: translateX(1.75rem);\n  box-shadow: 0 0.125rem 0.3125rem rgba(0, 0, 0, 0.2), 0 0 0 0.1875rem #ef4444;\n}\n/*# sourceMappingURL=admin-management.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminManagement2, [{
    type: Component,
    args: [{ selector: "app-admin-management", imports: [
      FormsModule,
      CommonModule
    ], template: '<!--  main container for admin management -->\r\n<div class="admin-management-container px-10 py-2">\r\n  <!-- header Section -->\r\n  <div class="flex items-center justify-between pb-2">\r\n    <div>\r\n      <h2 class="text-3xl font-bold mb-0" style="color: #ff1916">\r\n        Admin Management\r\n      </h2>\r\n      <p class="text-[#6b7280]">\r\n        Manage administrative access and permissions for your organization\r\n      </p>\r\n    </div>\r\n    <div class="mb-3 d-flex gap-2">\r\n      <button class="px-2 py-2 border rounded bg-light d-flex align-items-center gap-2 text-dark fw-bold fs-6"\r\n        (click)="displayNonAdminUsers()" data-bs-toggle="modal" data-bs-target="#AssignAdminModal">\r\n        <img src="../../assets/images/adminDashboardIcons/person_add.svg" alt="" />Assign Admin\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class="px-4 py-4 border border-secondary bg-white" style="border-radius: 20px; height: 70vh">\r\n    <div class="d-flex align-items-center justify-content-between flex-wrap mb-4 gap-3">\r\n      <!-- Title Section -->\r\n      <div>\r\n        <h1 class="h4 mb-1">Admin List</h1>\r\n        <p class="text-muted mb-0">A list of all admins in the system.</p>\r\n      </div>\r\n\r\n      <!-- Search & Filter Section -->\r\n      <div class="d-flex flex-nowrap align-items-center gap-2 w-100" style="max-width: 30vw">\r\n        <!-- Search Box -->\r\n        <div class="input-group flex-grow-1">\r\n          <span class="input-group-text bg-white border-end-0">\r\n            <i class="bi bi-search"></i>\r\n          </span>\r\n          <input type="text" class="form-control border-start-0" placeholder="Search admin..." />\r\n        </div>\r\n\r\n        <!-- Filter Button -->\r\n        <button class="btn btn-light d-flex align-items-center gap-2 flex-shrink-0">\r\n          <img src="../../assets/images/filter_alt.svg" alt="Filter" class="img-fluid" width="16" height="16" />\r\n          <span class="fw-semibold">Filter</span>\r\n        </button>\r\n      </div>\r\n    </div>\r\n    <!-- Admin Table -->\r\n    <div class="table-responsive scrollable-content overflow-auto max-h-[55vh]">\r\n      <table class="table rounded">\r\n        <thead>\r\n          <tr>\r\n            <th class="text-secondary">Name & Email</th>\r\n            <th class="text-secondary">Department</th>\r\n            <th class="text-secondary">Role</th>\r\n            <th class="text-secondary">Action</th>\r\n          </tr>\r\n        </thead>\r\n        <tbody>\r\n          <!-- Show users if any -->\r\n          <tr *ngFor="let user of adminUsers()" class="align-middle">\r\n            <td class="d-flex align-items-center gap-2">\r\n              <button class="w-8 h-8 bg-light rounded-circle transition-colors relative" aria-label="View profile">\r\n                <div class="avatar-placeholder">{{ getInitials(user.name) }}</div>\r\n              </button>\r\n              <div>\r\n                {{ user.name }}\r\n                <div style="font-size: smaller; color: gray">\r\n                  {{ user.email }}\r\n                </div>\r\n              </div>\r\n            </td>\r\n            <td>Active</td>\r\n            <td>\r\n              <span *ngIf="user.isAdmin" class="badge rounded-pill border border-danger text-danger px-3 py-1 me-2">{{\r\n                user.role }}</span>\r\n            </td>\r\n            <td>\r\n              \r\n              <button *ngIf="user.isAdmin" style="background-color: #ef4444;" class="btn btn-sm text-white "\r\n                title="Remove admin privileges from this user"\r\n                (click)="revokeAdmin(user.id)">\r\n                Revoke\r\n              </button>\r\n            </td>\r\n          </tr>\r\n          <!-- Show message if users is empty -->\r\n          <!-- <tr *ngIf="this.adminUsers().length === 0">\r\n            <td colspan="4" class="text-center text-muted">No admin exists</td>\r\n          </tr> -->\r\n        </tbody>\r\n      </table>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<!-- Assign Admin Modal -->\r\n<div class="modal fade" id="AssignAdminModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">\r\n  <div class="modal-dialog modal-dialog-centered modal-content-scrollable">\r\n    <div class="modal-content position-relative">\r\n      <div class="modal-body">\r\n        <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal"></button>\r\n        <form>\r\n          <div>\r\n            <h2 class="text-3xl font-bold mb-0" style="color: #ff1916">\r\n              Assign Admin Access\r\n            </h2>\r\n            <p class="text-[#6b7280]">\r\n              Assign admin access by selecting the profile\r\n            </p>\r\n          </div>\r\n\r\n          <div class="input-group flex-grow-1">\r\n            <span class="input-group-text bg-light border-end-0">\r\n              <i class="bi bi-search"></i>\r\n            </span>\r\n            <input type="text" class="form-control border-start-0"\r\n              placeholder="Search by name, email, or department...." />\r\n          </div>\r\n          <div class="scrollable-content max-h-[60vh] overflow-auto">\r\n            <!-- List of employees -->\r\n            <div *ngFor="let user of Employees()" class="mt-3 border p-2 rounded d-flex align-items-center gap-2">\r\n              <button class="btn p-0 rounded-circle" style="\r\n                width: 32px;\r\n                height: 32px;\r\n                background-color: rgb(237, 237, 237);\r\n              " aria-label="View profile">\r\n                <div class="avatar-placeholder">{{ getInitials(user.name) }}</div>\r\n              </button>\r\n\r\n              <div>\r\n                {{ user.name }}\r\n                <div style="font-size: smaller; color: gray">{{user.email}}</div>\r\n              </div>\r\n\r\n              <!-- custom toggle -->\r\n              <label class="toggle-switch d-inline-block position-relative ms-auto">\r\n                <input type="checkbox" class="d-none" [(ngModel)]="user.isAdmin" (change)="onToggle(user)"\r\n                  [ngModelOptions]="{standalone: true}" />\r\n                <div class="toggle-switch-background position-absolute top-0 start-0 w-100 h-100 rounded-pill">\r\n                </div>\r\n                <div class="toggle-switch-handle position-absolute bg-white rounded-circle shadow"></div>\r\n              </label>\r\n            </div>\r\n          </div>\r\n        </form>\r\n        <!-- label of selected Users -->\r\n        <div *ngIf="selectedCount > 0" class="mt-3 mb-3 text-danger rounded py-1 px-2"\r\n          style="background-color: #fcdada">\r\n          <span><small>{{ selectedCount }} employees selected for admin\r\n              assignment</small></span>\r\n        </div>\r\n        <div class="modal-footer mt-3">\r\n          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">\r\n            Cancel\r\n          </button>\r\n          <button type="button" class="btn btn-danger" (click)="assignAdmin()">\r\n            Assign Admin\r\n          </button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>', styles: ["/* src/components/admin-management/admin-management.css */\n.toggle-switch {\n  display: inline-block;\n  position: relative;\n  width: 3rem;\n  height: 1.3rem;\n  cursor: pointer;\n}\n.toggle-switch-handle {\n  position: absolute;\n  width: 1.1rem;\n  height: 1.1rem;\n  top: 0.1rem;\n  left: 0.1rem;\n  background-color: white;\n  border-radius: 50%;\n  transition: transform 0.3s ease-in-out;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.toggle-switch-background {\n  background-color: #ddd;\n  box-shadow: inset 0 0 0 0.125rem #ccc;\n  transition: background-color 0.3s ease-in-out;\n}\n.toggle-switch input[type=checkbox]:checked + .toggle-switch-background {\n  background-color: #ef4444;\n  box-shadow: inset 0 0 0 0.125rem #ef4444;\n}\n.toggle-switch input[type=checkbox]:checked + .toggle-switch-background + .toggle-switch-handle {\n  transform: translateX(1.75rem);\n  box-shadow: 0 0.125rem 0.3125rem rgba(0, 0, 0, 0.2), 0 0 0 0.1875rem #ef4444;\n}\n/*# sourceMappingURL=admin-management.css.map */\n"] }]
  }], () => [{ type: ToastrService }, { type: AdminManagement }, { type: FetchResource }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminManagement2, { className: "AdminManagement", filePath: "src/components/admin-management/admin-management.ts", lineNumber: 17 });
})();
export {
  AdminManagement2 as AdminManagement
};
//# sourceMappingURL=chunk-YTGDELYM.js.map
