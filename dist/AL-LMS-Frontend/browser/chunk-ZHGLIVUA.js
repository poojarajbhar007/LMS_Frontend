import {
  LeaveSummary
} from "./chunk-OG2AG4AB.js";
import {
  EmployeeModuleService
} from "./chunk-JWIMCXGD.js";
import {
  CookieService
} from "./chunk-3CYZYI2Z.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-MZWXCUPA.js";
import {
  GET_EMPLOYEE_LEAVE
} from "./chunk-WMMAMGFC.js";
import "./chunk-R3EPSYKJ.js";
import {
  HttpClient,
  HttpHeaders
} from "./chunk-NTXSY4GD.js";
import {
  CommonModule,
  NgClass,
  NgForOf
} from "./chunk-WFZDCTH6.js";
import {
  ChangeDetectorRef,
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction2,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-B4KHZMIM.js";

// src/employee-module/team-leave/team-leave.ts
var _c0 = (a0, a1) => ({ "bg-danger": a0, "bg-warning ": a1 });
function TeamLeave_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "div")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 6);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 7)(11, "div", 8)(12, "strong");
    \u0275\u0275text(13, "Leave Type:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 9);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 8)(17, "strong");
    \u0275\u0275text(18, "Duration:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 8)(21, "strong");
    \u0275\u0275text(22, "Period:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 10)(25, "div", 4)(26, "button", 11);
    \u0275\u0275text(27, "View details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 12);
    \u0275\u0275element(29, "img", 13);
    \u0275\u0275text(30, " Forward ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div")(32, "button", 14);
    \u0275\u0275text(33, "Reject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 15);
    \u0275\u0275text(35, "Approve");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const req_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getInitials(req_r1.name), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(req_r1.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(req_r1.empId);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(7, _c0, req_r1.code === "CL", req_r1.code === "SL"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(req_r1.code);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", req_r1.duration);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", req_r1.period);
  }
}
var TeamLeave = class _TeamLeave {
  requests = [
    {
      name: "Robin Singh",
      empId: "EMP001",
      leaveType: "Casual Leave",
      code: "CL",
      duration: "3 Days",
      period: "04 Jun 2024 \u2013 06 Jun 2025",
      status: "Pending"
    },
    {
      name: "Olivia Martin",
      empId: "EMP001",
      leaveType: "Sick Leave",
      code: "SL",
      duration: "3 Days",
      period: "04 Jun 2024 \u2013 06 Jun 2025",
      status: "Approved"
    }
  ];
  getInitials(name) {
    if (!name)
      return "";
    return name.split(" ").map((n) => n.charAt(0)).join("").toUpperCase();
  }
  static \u0275fac = function TeamLeave_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamLeave)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TeamLeave, selectors: [["app-team-leave"]], decls: 6, vars: 1, consts: [[1, "card", "p-3"], [1, "text-muted", "small"], ["class", "card p-3 mb-3 border", 4, "ngFor", "ngForOf"], [1, "card", "p-3", "mb-3", "border"], [1, "d-flex"], [1, "rounded-circle", "bg-secondary", "text-white", "d-flex", "justify-content-center", "align-items-center", 2, "width", "35px", "height", "35px", "font-weight", "600", "margin-right", "7px"], [1, "small", "text-muted"], [1, "mt-2", "d-flex", "justify-content-between"], [1, "small", "record"], [1, "badge", 3, "ngClass"], [1, "d-flex", "justify-content-between", "gap-2", "mt-4"], [1, "btn", "btn-outline-primary", "btn-sm"], [1, "btn", "btn-outline-secondary", "btn-sm", "d-flex", "align-items-center"], ["src", "assets/images/Forward.svg", "alt", "Forward Icon", "width", "18", "height", "18", 1, "Forward"], [1, "btn", "btn-danger", "btn-sm"], [1, "btn", "btn-success", "btn-sm"]], template: function TeamLeave_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h5");
      \u0275\u0275text(2, "Team on Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p", 1);
      \u0275\u0275text(4, "Manage leave requests from your team members.");
      \u0275\u0275elementEnd();
      \u0275\u0275template(5, TeamLeave_div_5_Template, 36, 10, "div", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.requests);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf], styles: ["\n\n.record[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-right: 2rem;\n}\n.btn[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.badge[_ngcontent-%COMP%] {\n  width: max-content;\n}\n.Forward[_ngcontent-%COMP%] {\n  margin-right: 2px;\n}\n/*# sourceMappingURL=team-leave.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TeamLeave, [{
    type: Component,
    args: [{ selector: "app-team-leave", imports: [CommonModule], template: `<div class="card p-3">\r
  <h5>Team on Leave</h5>\r
  <p class="text-muted small">Manage leave requests from your team members.</p>\r
  <div *ngFor="let req of requests" class="card p-3 mb-3 border">\r
    <div class="d-flex ">\r
\r
      <div\r
    class="rounded-circle bg-secondary text-white d-flex justify-content-center align-items-center"\r
    style="width: 35px; height: 35px; font-weight: 600; margin-right: 7px; "\r
  >\r
 {{ getInitials(req.name) }}    \r
  </div>  \r
        \r
      <div>\r
        <div><strong>{{ req.name }}</strong></div>\r
        <div class="small text-muted">{{ req.empId }}</div>\r
      </div>\r
      \r
      <!-- <span class="badge" [ngClass]="{\r
        'bg-warning text-dark': req.status === 'Pending',\r
        'bg-success': req.status === 'Approved'\r
      }">{{ req.status }}</span> -->\r
      \r
    </div>\r
    <div class="mt-2 d-flex justify-content-between">\r
      <div class="small record  "><strong>Leave Type:</strong> <span class="badge" [ngClass]="{\r
        'bg-danger': req.code === 'CL',\r
        'bg-warning ': req.code === 'SL'\r
      }">{{ req.code }}</span></div>\r
      <div class="small record"><strong>Duration:</strong> {{ req.duration }}</div>\r
      <div class="small record"><strong>Period:</strong> {{ req.period }}</div>\r
    </div>\r
    <div class="d-flex justify-content-between gap-2 mt-4">\r
     \r
      \r
      <div  class=" d-flex">\r
         <button class="btn btn-outline-primary btn-sm">View details</button>\r
      <!-- <button class="btn btn-outline-secondary btn-sm">Forward</button> -->\r
      <button class="btn btn-outline-secondary btn-sm d-flex align-items-center ">\r
    <img src="assets/images/Forward.svg" class="Forward" alt="Forward Icon" width="18" height="18" />\r
 Forward\r
\r
</button>\r
      </div>\r
      <div>\r
        <button class="btn btn-danger btn-sm">Reject</button>\r
      <button class="btn btn-success btn-sm">Approve</button>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/employee-module/team-leave/team-leave.css */\n.record {\n  display: flex;\n  flex-direction: column;\n  margin-right: 2rem;\n}\n.btn {\n  margin-right: 4px;\n}\n.badge {\n  width: max-content;\n}\n.Forward {\n  margin-right: 2px;\n}\n/*# sourceMappingURL=team-leave.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TeamLeave, { className: "TeamLeave", filePath: "src/employee-module/team-leave/team-leave.ts", lineNumber: 20 });
})();

// src/employee-module/upcomig-holidays/upcomig-holidays.ts
function UpcomigHolidays_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 6);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 7);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const holiday_r1 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(holiday_r1.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(holiday_r1.date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(holiday_r1.type);
  }
}
var UpcomigHolidays = class _UpcomigHolidays {
  holidays = [
    { name: "Independence Day", date: "Friday, August 15, 2025", type: "General Holiday" },
    { name: "Independence Day", date: "Friday, August 15, 2025", type: "General Holiday" },
    { name: "Independence Day", date: "Friday, August 15, 2025", type: "General Holiday" }
  ];
  static \u0275fac = function UpcomigHolidays_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpcomigHolidays)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UpcomigHolidays, selectors: [["app-upcomig-holidays"]], decls: 7, vars: 1, consts: [[1, "card", "p-3"], [1, "bi", "bi-calendar", "me-2", 2, "color", "red"], [1, "text-muted", "small"], ["class", "card holiday mb-2 p-2 border border-danger-subtle  bg-opacity-10", 4, "ngFor", "ngForOf"], [1, "card", "holiday", "mb-2", "p-2", "border", "border-danger-subtle", "bg-opacity-10"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "small", "text-muted"], [1, "badge", "bg-danger-subtle", "text-danger", "border", "border-danger", "small"]], template: function UpcomigHolidays_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h5");
      \u0275\u0275element(2, "i", 1);
      \u0275\u0275text(3, " Upcoming Holidays");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 2);
      \u0275\u0275text(5, "Company-wide holidays.");
      \u0275\u0275elementEnd();
      \u0275\u0275template(6, UpcomigHolidays_div_6_Template, 9, 3, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("ngForOf", ctx.holidays);
    }
  }, dependencies: [CommonModule, NgForOf], styles: ["\n\n.card.holiday[_ngcontent-%COMP%]:hover {\n  background-color: #f8d7da !important;\n  transition: background-color 0.3s ease;\n  cursor: pointer;\n}\n/*# sourceMappingURL=upcomig-holidays.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UpcomigHolidays, [{
    type: Component,
    args: [{ selector: "app-upcomig-holidays", imports: [CommonModule], template: '<div class="card p-3">\r\n  <h5>\r\n    <!-- <img src="/assets/icons/holiday.svg" class="me-2" width="20" /> -->\r\n          <i class="bi bi-calendar me-2" style="color: red;" ></i>\r\n\r\n    Upcoming Holidays</h5>\r\n  <p class="text-muted small">Company-wide holidays.</p>\r\n  <div *ngFor="let holiday of holidays" class="card holiday mb-2 p-2 border border-danger-subtle  bg-opacity-10">\r\n    <div class="d-flex justify-content-between align-items-center">\r\n      <div>\r\n        <strong>{{ holiday.name }}</strong>\r\n        <div class="small text-muted">{{ holiday.date }}</div>\r\n      </div>\r\n      <span class="badge bg-danger-subtle text-danger border border-danger small">{{ holiday.type }}</span>\r\n    </div>\r\n  </div>\r\n</div>\r\n', styles: ["/* src/employee-module/upcomig-holidays/upcomig-holidays.css */\n.card.holiday:hover {\n  background-color: #f8d7da !important;\n  transition: background-color 0.3s ease;\n  cursor: pointer;\n}\n/*# sourceMappingURL=upcomig-holidays.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UpcomigHolidays, { className: "UpcomigHolidays", filePath: "src/employee-module/upcomig-holidays/upcomig-holidays.ts", lineNumber: 16 });
})();

// src/employee-module/employee-home/employee-home.ts
var _c02 = () => ["/employee-dashboard", "leave"];
var EmployeeHome = class _EmployeeHome {
  cookieService;
  http;
  _leaveService;
  cd;
  currentUser = "Employee";
  leaveStat;
  leaveStats = [];
  constructor(cookieService, http, _leaveService, cd) {
    this.cookieService = cookieService;
    this.http = http;
    this._leaveService = _leaveService;
    this.cd = cd;
  }
  ngOnInit() {
    const user = this.cookieService.get("loggedInUser");
    if (user) {
      this.currentUser = JSON.parse(user).name;
    } else {
      this.currentUser = "Employee";
    }
  }
  getleave() {
    const user = this.cookieService.get("loggedInUser");
    const token = JSON.parse(user).token;
    const headers = new HttpHeaders({
      "Authorization": `Bearer ${token}`,
      "Accept": "application/json"
    });
    this.http.get(GET_EMPLOYEE_LEAVE, { headers }).subscribe({
      next: (res) => {
        const data = res.data;
        this.leaveStats = [...data];
        this.cd.detectChanges();
        console.log("\u2705 Success:", res);
      },
      error: (err) => console.error("\u274C Error:", err)
    });
  }
  static \u0275fac = function EmployeeHome_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmployeeHome)(\u0275\u0275directiveInject(CookieService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(EmployeeModuleService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmployeeHome, selectors: [["app-employee-home"]], decls: 16, vars: 3, consts: [[1, "container-fluid", "px-4", "pb-5"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "fw-bold", "r-color", "mb-1"], [1, "text-muted", "small", "mb-0"], [1, "btn", "btn-danger", "d-flex", "align-items-center", 3, "routerLink"], [1, "bi", "bi-plus-circle", "me-2"], [1, "row", "mt-3"], [1, "col-md-7"], [1, "col-md-5"]], template: function EmployeeHome_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h4", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Small progress each day adds up to big results");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 4);
      \u0275\u0275element(8, "i", 5);
      \u0275\u0275text(9, " Apply for Leave ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(10, "app-leave-summary");
      \u0275\u0275elementStart(11, "div", 6)(12, "div", 7);
      \u0275\u0275element(13, "app-team-leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 8);
      \u0275\u0275element(15, "app-upcomig-holidays");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("Welcome back, ", ctx.currentUser);
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(2, _c02));
    }
  }, dependencies: [LeaveSummary, TeamLeave, UpcomigHolidays, RouterModule, RouterLink, CommonModule], styles: ["\n\n.btn-danger[_ngcontent-%COMP%] {\n  background-color: #ff0000;\n}\n/*# sourceMappingURL=employee-home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmployeeHome, [{
    type: Component,
    args: [{ selector: "app-employee-home", imports: [LeaveSummary, TeamLeave, UpcomigHolidays, RouterModule, CommonModule], template: `<div class="container-fluid px-4 pb-5 ">\r
  <!-- <h4 class="fw-bold r-color">Welcome back, Tejaswini</h4>\r
  <p class="text-muted small">Small progress each day adds up to big results</p> -->\r
\r
  <div class="d-flex justify-content-between align-items-center mb-2">\r
    <div>\r
      <h4 class="fw-bold r-color mb-1">Welcome back, {{currentUser}}</h4>\r
      <p class="text-muted small mb-0">Small progress each day adds up to big results</p>\r
    </div>\r
    <button class="btn btn-danger d-flex align-items-center" [routerLink]="['/employee-dashboard', 'leave']" >\r
      <i class="bi bi-plus-circle me-2"></i> Apply for Leave\r
    </button>\r
  </div>\r
\r
\r
<app-leave-summary></app-leave-summary>\r
  <div class="row mt-3">\r
    <div class="col-md-7">\r
        <app-team-leave></app-team-leave>\r
    </div>\r
    <div class="col-md-5">\r
        <app-upcomig-holidays></app-upcomig-holidays>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/employee-module/employee-home/employee-home.css */\n.btn-danger {\n  background-color: #ff0000;\n}\n/*# sourceMappingURL=employee-home.css.map */\n"] }]
  }], () => [{ type: CookieService }, { type: HttpClient }, { type: EmployeeModuleService }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmployeeHome, { className: "EmployeeHome", filePath: "src/employee-module/employee-home/employee-home.ts", lineNumber: 19 });
})();
export {
  EmployeeHome
};
//# sourceMappingURL=chunk-ZHGLIVUA.js.map
