import {
  Router
} from "./chunk-MZWXCUPA.js";
import "./chunk-R3EPSYKJ.js";
import "./chunk-NTXSY4GD.js";
import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-WFZDCTH6.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-B4KHZMIM.js";

// src/employee-module/leave-module/team-on-leave/team-leave-history/team-leave-history.ts
function TeamLeaveHistory_div_5_div_30_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "strong");
    \u0275\u0275text(2, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const leave_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", leave_r5.reason, " ");
  }
}
function TeamLeaveHistory_div_5_div_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275template(1, TeamLeaveHistory_div_5_div_30_div_1_Template, 5, 1, "div", 19);
    \u0275\u0275elementStart(2, "div", 20)(3, "button", 21);
    \u0275\u0275listener("click", function TeamLeaveHistory_div_5_div_30_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToDetail(1));
    });
    \u0275\u0275text(4, "View Details");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const leave_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", leave_r5.reason);
  }
}
function TeamLeaveHistory_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6)(3, "h5", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 8)(6, "div", 9);
    \u0275\u0275element(7, "i", 10);
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9, "Session");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "br");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 9);
    \u0275\u0275element(13, "i", 11);
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15, "Applied On");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "br");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 9);
    \u0275\u0275element(19, "i", 12);
    \u0275\u0275elementStart(20, "strong");
    \u0275\u0275text(21, "Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "br");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 13)(25, "div")(26, "span", 14);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 15)(29, "i", 16);
    \u0275\u0275listener("click", function TeamLeaveHistory_div_5_Template_i_click_29_listener() {
      const i_r2 = \u0275\u0275restoreView(_r1).index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleExpand(i_r2));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(30, TeamLeaveHistory_div_5_div_30_Template, 5, 1, "div", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const leave_r5 = ctx.$implicit;
    const i_r2 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(leave_r5.type);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", leave_r5.session, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", leave_r5.appliedOn, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", leave_r5.duration, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.getStatusClass(leave_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", leave_r5.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.expandedIndex === i_r2 ? "bi-chevron-up" : "bi-chevron-down");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.expandedIndex === i_r2);
  }
}
var TeamLeaveHistory = class _TeamLeaveHistory {
  router;
  constructor(router) {
    this.router = router;
  }
  leaves = [
    {
      type: "Sick Leave",
      session: "15/04/2025 - 17/04/2025",
      appliedOn: "15/04/2025",
      duration: "2 days",
      pendingWith: "John Doe",
      status: "Pending",
      reason: "Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference."
    },
    {
      type: "Sick Leave",
      session: "15/04/2025 - 17/04/2025",
      appliedOn: "15/04/2025",
      duration: "2 days",
      pendingWith: "",
      status: "Approved",
      reason: "Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference."
    }
  ];
  //   getStatusColor(status: string): string {
  //   switch (status) {
  //     case 'Approved':
  //       return '#d4edda'; // light green
  //     case 'Rejected':
  //       return '#f8d7da'; // light red
  //     case 'Pending':
  //       return '#fff3cd'; // light yellow
  //     case 'Cancelled':
  //       return '#e2e3e5'; // light gray
  //     default:
  //       return '#f0f0f0'; // fallback color
  //   }
  // }
  getStatusClass(status) {
    switch (status) {
      case "Approved":
        return "status-approved";
      case "Rejected":
        return "status-rejected";
      case "Pending":
        return "status-pending";
      case "Cancelled":
        return "status-cancelled";
      default:
        return "status-default";
    }
  }
  expandedIndex = null;
  toggleExpand(index) {
    this.expandedIndex = this.expandedIndex === index ? null : index;
  }
  goToDetail(leaveId) {
    this.router.navigate(["/employee-dashboard/leave/history", leaveId]);
  }
  static \u0275fac = function TeamLeaveHistory_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamLeaveHistory)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TeamLeaveHistory, selectors: [["app-team-leave-history"]], decls: 6, vars: 1, consts: [[1, "container", "shadow-sm", "my-2", "py-4", "px-5", "bg-white"], [1, "fw-bold"], [1, "text-muted"], ["class", "card mb-3 shadow-sm  rounded-4", 4, "ngFor", "ngForOf"], [1, "card", "mb-3", "shadow-sm", "rounded-4"], [1, "card-body", "p-3"], [1, "d-flex", "justify-content-between", "align-items-start"], [1, "fw-semibold"], [1, "row", "mt-3", "text-secondary", "small"], [1, "col-md-3", "mb-2"], [1, "bi", "bi-calendar3", "text-danger", "me-1"], [1, "bi", "bi-file-earmark-text", "text-danger", "me-1"], [1, "bi", "bi-clock", "text-danger", "me-1"], [1, "col-md-2", "mb-2"], [1, "badge", "px-3", "py-2", "rounded-pill", 3, "ngClass"], [1, "col-md-1"], [1, "bi", "ms-2", 2, "cursor", "pointer", "font-size", "1.2rem", 3, "click", "ngClass"], ["class", "mt-3", 4, "ngIf"], [1, "mt-3"], [4, "ngIf"], [1, "text-end", "mt-3"], [1, "btn", "btn-outline-dark", "btn-sm", 3, "click"], [1, "bg-subtle", "p-3", "rounded-2", "small", "mt-1", "border"]], template: function TeamLeaveHistory_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h4", 1);
      \u0275\u0275text(2, "Team Leave Management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p", 2);
      \u0275\u0275text(4, "Review and approve leave requests from your team members");
      \u0275\u0275elementEnd();
      \u0275\u0275template(5, TeamLeaveHistory_div_5_Template, 31, 8, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.leaves);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf], styles: ["\n\n.container[_ngcontent-%COMP%] {\n  border-radius: 15px;\n}\n.bg-subtle[_ngcontent-%COMP%] {\n  background-color: #EFF6FF;\n  color: #6F6C8F;\n  font-size: 14px;\n  font-weight: 300;\n}\n.status-approved[_ngcontent-%COMP%] {\n  background-color: #d4edda;\n  color: #035B03;\n}\n.status-rejected[_ngcontent-%COMP%] {\n  background-color: #f8d7da;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background-color: #fff3cd;\n  color: #EAB308;\n}\n.status-cancelled[_ngcontent-%COMP%] {\n  background-color: #e2e3e5;\n}\n.status-default[_ngcontent-%COMP%] {\n  background-color: #f0f0f0;\n}\n/*# sourceMappingURL=team-leave-history.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TeamLeaveHistory, [{
    type: Component,
    args: [{ selector: "app-team-leave-history", imports: [CommonModule], template: `<!-- pending-leaves.component.html -->\r
<div class="container shadow-sm my-2 py-4 px-5  bg-white ">\r
  <h4 class="fw-bold">Team Leave Management</h4>\r
  <p class="text-muted">Review and approve leave requests from your team members</p>\r
\r
  <div *ngFor="let leave of leaves; let i = index " class="card mb-3 shadow-sm  rounded-4">\r
    <div class="card-body p-3">\r
      <div class="d-flex justify-content-between align-items-start">\r
        <h5 class="fw-semibold">{{ leave.type }}</h5>\r
      </div>\r
\r
      <div class="row mt-3 text-secondary small  ">\r
        <div class="col-md-3 mb-2">\r
          <i class="bi bi-calendar3 text-danger me-1"></i>\r
          <strong>Session</strong><br />\r
          {{ leave.session }}\r
        </div>\r
        <div class="col-md-3 mb-2">\r
          <i class="bi bi-file-earmark-text text-danger me-1"></i>\r
          <strong>Applied On</strong><br />\r
          {{ leave.appliedOn }}\r
        </div>\r
        <div class="col-md-3 mb-2">\r
          <i class="bi bi-clock text-danger me-1"></i>\r
          <strong>Duration</strong><br />\r
          {{ leave.duration }}\r
        </div>\r
        <div class="col-md-2 mb-2">\r
          <div>\r
            <span\r
                class="badge  px-3 py-2 rounded-pill"\r
                [ngClass]="getStatusClass(leave.status)">\r
                {{ leave.status }}\r
          </span>\r
           \r
          </div>\r
        </div>\r
        <div class="col-md-1">\r
              <i class="bi ms-2" [ngClass]="expandedIndex === i ? 'bi-chevron-up' : 'bi-chevron-down'" (click)="toggleExpand(i)"\r
              style="cursor: pointer; font-size: 1.2rem;">\r
            </i>\r
        </div>\r
      </div>\r
\r
         <!-- Expanded Section -->\r
    <div *ngIf="expandedIndex === i" class="mt-3">\r
      <div *ngIf="leave.reason" >\r
        <strong>Reason</strong>\r
         <div class="bg-subtle  p-3 rounded-2 small mt-1 border">\r
          {{ leave.reason }}\r
        </div>\r
      </div>\r
      \r
      <div class="text-end mt-3">\r
        <button (click)="goToDetail(1)" class="btn btn-outline-dark btn-sm">View Details</button>\r
      </div>\r
    </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/employee-module/leave-module/team-on-leave/team-leave-history/team-leave-history.css */\n.container {\n  border-radius: 15px;\n}\n.bg-subtle {\n  background-color: #EFF6FF;\n  color: #6F6C8F;\n  font-size: 14px;\n  font-weight: 300;\n}\n.status-approved {\n  background-color: #d4edda;\n  color: #035B03;\n}\n.status-rejected {\n  background-color: #f8d7da;\n}\n.status-pending {\n  background-color: #fff3cd;\n  color: #EAB308;\n}\n.status-cancelled {\n  background-color: #e2e3e5;\n}\n.status-default {\n  background-color: #f0f0f0;\n}\n/*# sourceMappingURL=team-leave-history.css.map */\n"] }]
  }], () => [{ type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TeamLeaveHistory, { className: "TeamLeaveHistory", filePath: "src/employee-module/leave-module/team-on-leave/team-leave-history/team-leave-history.ts", lineNumber: 12 });
})();
export {
  TeamLeaveHistory
};
//# sourceMappingURL=chunk-MCY3BQCZ.js.map
