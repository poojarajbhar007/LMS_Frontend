import {
  Router
} from "./chunk-MZWXCUPA.js";
import "./chunk-R3EPSYKJ.js";
import "./chunk-NTXSY4GD.js";
import {
  CommonModule,
  NgForOf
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

// src/employee-module/leave-module/team-on-leave/team-leave-pending/team-leave-pending.ts
function TeamLeavePending_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6)(3, "h5", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 8);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 9)(8, "div", 10);
    \u0275\u0275element(9, "i", 11);
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11, "Session");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "br");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 12);
    \u0275\u0275element(15, "i", 13);
    \u0275\u0275elementStart(16, "strong");
    \u0275\u0275text(17, "Applied On");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "br");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 12);
    \u0275\u0275element(21, "i", 14);
    \u0275\u0275elementStart(22, "strong");
    \u0275\u0275text(23, "Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "br");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 10);
    \u0275\u0275element(27, "i", 15);
    \u0275\u0275elementStart(28, "strong");
    \u0275\u0275text(29, "Pending With");
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "br");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 16)(33, "strong");
    \u0275\u0275text(34, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 17);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 18)(38, "button", 19);
    \u0275\u0275listener("click", function TeamLeavePending_div_5_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToDetail(1));
    });
    \u0275\u0275text(39, "View Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 20);
    \u0275\u0275text(41, "Withdraw");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const leave_r3 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(leave_r3.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(leave_r3.status);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", leave_r3.session, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", leave_r3.appliedOn, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", leave_r3.duration, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", leave_r3.pendingWith, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", leave_r3.reason, " ");
  }
}
var TeamLeavePending = class _TeamLeavePending {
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
      pendingWith: "Rob",
      status: "Pending",
      reason: "Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference."
    }
  ];
  goToDetail(leaveId) {
    this.router.navigate(["/employee-dashboard/leave/pending", leaveId]);
  }
  static \u0275fac = function TeamLeavePending_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamLeavePending)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TeamLeavePending, selectors: [["app-team-leave-pending"]], decls: 6, vars: 1, consts: [[1, "container", "shadow-sm", "px-5", "py-4", "bg-white"], [1, "fw-bold"], [1, "text-muted"], ["class", "card  mb-3 shadow-sm  rounded-4", 4, "ngFor", "ngForOf"], [1, "card", "mb-3", "shadow-sm", "rounded-4"], [1, "card-body", "p-4"], [1, "d-flex", "justify-content-between", "align-items-start"], [1, "fw-semibold"], [1, "badge", "status", "px-3", "py-2", "rounded-pill"], [1, "row", "mt-3", "text-secondary", "small", "justify-content-between"], [1, "col-md-3", "mb-2"], [1, "bi", "bi-calendar3", "text-danger", "me-1"], [1, "col-md-2", "mb-2"], [1, "bi", "bi-file-earmark-text", "text-danger", "me-1"], [1, "bi", "bi-clock", "text-danger", "me-1"], [1, "bi", "bi-file-earmark-person", "text-danger", "me-1"], [1, "mt-3"], [1, "bg-subtle", "p-3", "rounded-2", "small", "mt-1", "border"], [1, "d-flex", "justify-content-end", "mt-4", "gap-2"], [1, "btn", "btn-outline-dark", "btn-sm", "px-4", 3, "click"], [1, "btn", "btn-dangers", "bgR", "btn-sm", "px-4"]], template: function TeamLeavePending_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h4", 1);
      \u0275\u0275text(2, "Pending Application");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p", 2);
      \u0275\u0275text(4, "Pending Leave Requests for Your Approval");
      \u0275\u0275elementEnd();
      \u0275\u0275template(5, TeamLeavePending_div_5_Template, 42, 7, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.leaves);
    }
  }, dependencies: [CommonModule, NgForOf], styles: ["\n\n.container[_ngcontent-%COMP%] {\n  border-radius: 15px;\n}\n.card[_ngcontent-%COMP%] {\n  border-radius: 1rem !important;\n}\n.badge[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n}\n.status[_ngcontent-%COMP%] {\n  background-color: #fff2C9;\n  color: #CA8B06;\n}\n.bgR[_ngcontent-%COMP%] {\n  background-color: #ff0000;\n  color: white;\n}\n.bg-subtle[_ngcontent-%COMP%] {\n  background-color: #EFF6FF;\n  color: #6F6C8F;\n  font-size: 14px;\n  font-weight: 300;\n}\n/*# sourceMappingURL=team-leave-pending.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TeamLeavePending, [{
    type: Component,
    args: [{ selector: "app-team-leave-pending", imports: [CommonModule], template: '<!-- pending-leaves.component.html -->\r\n<div class="container  shadow-sm  px-5 py-4  bg-white  ">\r\n  <h4 class="fw-bold">Pending Application</h4>\r\n  <p class="text-muted">Pending Leave Requests for Your Approval</p>\r\n\r\n  <div *ngFor="let leave of leaves; let i = index " class="card  mb-3 shadow-sm  rounded-4">\r\n    <div class="card-body p-4">\r\n      <div class="d-flex justify-content-between align-items-start">\r\n        <h5 class="fw-semibold">{{ leave.type }}</h5>\r\n   \r\n        <span class="badge status  px-3 py-2 rounded-pill">{{ leave.status }}</span>\r\n      </div>\r\n\r\n      <div class="row mt-3 text-secondary small justify-content-between">\r\n        <div class="col-md-3 mb-2">\r\n          <i class="bi bi-calendar3 text-danger me-1"></i>\r\n          <strong>Session</strong><br />\r\n          {{ leave.session }}\r\n        </div>\r\n        <div class="col-md-2 mb-2">\r\n          <i class="bi bi-file-earmark-text text-danger me-1"></i>\r\n          <strong>Applied On</strong><br />\r\n          {{ leave.appliedOn }}\r\n        </div>\r\n        <div class="col-md-2 mb-2">\r\n          <i class="bi bi-clock text-danger me-1"></i>\r\n          <strong>Duration</strong><br />\r\n          {{ leave.duration }}\r\n        </div>\r\n        <div class="col-md-3 mb-2"  >\r\n          <i class="bi bi-file-earmark-person text-danger me-1"></i>\r\n          <strong>Pending With</strong><br />\r\n          {{ leave.pendingWith }}\r\n        </div>\r\n      </div>\r\n\r\n      <div class="mt-3">\r\n        <strong>Reason</strong>\r\n        <div class="bg-subtle  p-3 rounded-2 small mt-1 border">\r\n          {{ leave.reason }}\r\n        </div>\r\n      </div>\r\n\r\n      <div class="d-flex justify-content-end mt-4 gap-2">\r\n        <button class="btn btn-outline-dark btn-sm px-4" (click)="goToDetail(1)" >View Details</button>\r\n        <button class="btn btn-dangers bgR btn-sm px-4">Withdraw</button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n', styles: ["/* src/employee-module/leave-module/team-on-leave/team-leave-pending/team-leave-pending.css */\n.container {\n  border-radius: 15px;\n}\n.card {\n  border-radius: 1rem !important;\n}\n.badge {\n  font-size: 0.8rem;\n}\n.status {\n  background-color: #fff2C9;\n  color: #CA8B06;\n}\n.bgR {\n  background-color: #ff0000;\n  color: white;\n}\n.bg-subtle {\n  background-color: #EFF6FF;\n  color: #6F6C8F;\n  font-size: 14px;\n  font-weight: 300;\n}\n/*# sourceMappingURL=team-leave-pending.css.map */\n"] }]
  }], () => [{ type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TeamLeavePending, { className: "TeamLeavePending", filePath: "src/employee-module/leave-module/team-on-leave/team-leave-pending/team-leave-pending.ts", lineNumber: 12 });
})();
export {
  TeamLeavePending
};
//# sourceMappingURL=chunk-7WUMXH7R.js.map
