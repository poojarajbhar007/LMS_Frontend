import {
  LeaveSummary
} from "./chunk-OG2AG4AB.js";
import "./chunk-JWIMCXGD.js";
import "./chunk-3CYZYI2Z.js";
import "./chunk-WMMAMGFC.js";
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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-B4KHZMIM.js";

// src/employee-module/leave-module/leave-balance/leave-balance.ts
function LeaveBalance_li_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const note_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(note_r1);
  }
}
var LeaveBalance = class _LeaveBalance {
  calcCircumference(radius) {
    return 2 * Math.PI * radius;
  }
  calcOffset(remaining, total, radius) {
    const percentUsed = 1 - remaining / total;
    return percentUsed * this.calcCircumference(radius);
  }
  total = 13;
  used = 7;
  get remaining() {
    return this.total - this.used;
  }
  get remainingPercent() {
    return (this.remaining / this.total * 100).toFixed(2);
  }
  leaveStats = [
    {
      type: "Casual Leave",
      code: "CL",
      color: "#e91e63",
      // Pink
      background: "#fff0f3",
      used: 4,
      total: 10
    },
    {
      type: "Sick Leave",
      code: "SL",
      color: "#2196f3",
      // Blue
      background: "#e3f2fd",
      used: 2,
      total: 8
    },
    {
      type: "Earned Leave",
      code: "EL",
      color: "#4caf50",
      // Green
      background: "#e8f5e9",
      used: 8,
      total: 12
    }
  ];
  importantNotes = [
    "Annual leave can be carried forward to the next year (maximum 5 days)",
    "Sick leave cannot be carried forward and will reset at the end of the year",
    "Casual leave must be used within the current year",
    "Leave applications should be submitted at least 24 hours in advance"
  ];
  getRemaining(leave) {
    return leave.total - leave.used;
  }
  getRemainingPercent(leave) {
    const remaining = leave.total - leave.used;
    const percent = remaining / leave.total * 100;
    return `${percent}, 100`;
  }
  static \u0275fac = function LeaveBalance_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LeaveBalance)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveBalance, selectors: [["app-leave-balance"]], decls: 13, vars: 1, consts: [[1, "container", "py-1", "px-5"], [1, "r-color", 2, "font-weight", "600"], [1, "text-muted"], [1, "card", "shadow-sm", "mt-5", "p-4"], [1, "d-flex", "align-items-center", "mb-3"], [1, "bi", "bi-info-circle-fill", "text-danger", "me-2"], [1, "fw-bold"], [1, "notes-list", "ps-3", "m-0"], [4, "ngFor", "ngForOf"]], template: function LeaveBalance_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
      \u0275\u0275text(2, "Leave Balance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p", 2);
      \u0275\u0275text(4, "View your current leave entitlements and usage");
      \u0275\u0275elementEnd();
      \u0275\u0275element(5, "app-leave-summary");
      \u0275\u0275elementStart(6, "div", 3)(7, "div", 4);
      \u0275\u0275element(8, "i", 5);
      \u0275\u0275elementStart(9, "strong", 6);
      \u0275\u0275text(10, "Important Notes");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "ul", 7);
      \u0275\u0275template(12, LeaveBalance_li_12_Template, 2, 1, "li", 8);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275property("ngForOf", ctx.importantNotes);
    }
  }, dependencies: [CommonModule, NgForOf, LeaveSummary], styles: ["\n\n.circular-chart[_ngcontent-%COMP%] {\n  display: block;\n  margin: 10px auto;\n  max-width: 100%;\n  transform-origin: center;\n}\n.circle-bg[_ngcontent-%COMP%] {\n  stroke: #eee;\n}\n.circle[_ngcontent-%COMP%] {\n  transition: stroke-dasharray 0.3s ease;\n}\n.important-notes-box[_ngcontent-%COMP%] {\n  border: 1px solid #d6e4ff;\n  background-color: #fff;\n  box-shadow: 0 0 4px rgba(0, 0, 0, 0.05);\n}\n.notes-list[_ngcontent-%COMP%] {\n  list-style-type: disc;\n  list-style-position: outside;\n  padding-left: 1.5rem;\n  margin: 0;\n  font-size: 16px;\n  color: #6f6c8f;\n}\n/*# sourceMappingURL=leave-balance.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveBalance, [{
    type: Component,
    args: [{ selector: "app-leave-balance", imports: [CommonModule, LeaveSummary], template: '<div class="container py-1 px-5">\r\n  <h2 class=" r-color" style="font-weight: 600;">Leave Balance</h2>\r\n  <p class="text-muted">View your current leave entitlements and usage</p>\r\n\r\n  <app-leave-summary></app-leave-summary>\r\n\r\n  <!-- Notes -->\r\n  <div class="card shadow-sm mt-5 p-4">\r\n    <div class="d-flex align-items-center mb-3">\r\n      <i class="bi bi-info-circle-fill text-danger me-2"></i>\r\n      <strong class="fw-bold">Important Notes</strong>\r\n    </div>\r\n\r\n    <ul class="notes-list ps-3 m-0">\r\n      <li *ngFor="let note of importantNotes">{{ note }}</li>\r\n    </ul>\r\n  </div>\r\n\r\n</div>\r\n\r\n\r\n\r\n<!-- // Alternate Design -->\r\n\r\n <!-- <div class="row ">\r\n    <div class="col-12 col-sm-6 col-md-4 d-flex justify-content-center p-2" *ngFor="let leave of leaveStats">\r\n      <div class="card p-3  shadow-sm w-100" [style.border-radius.px]="20" [style.background-color]="leave.background">\r\n\r\n        <div class="d-flex justify-content-between align-items-start">\r\n          <h5 class="fw-medium mb-2">{{ leave.type }}</h5>\r\n          <span [style.background-color]="leave.color" class="badge  text-white rounded-pill">{{ leave.code }}</span>\r\n        </div>\r\n\r\n        <div class="d-flex align-items-center justify-content-between">\r\n          <div class="position-relative me-3">\r\n            <svg width="144" height="144" viewBox="0 0 36 36" class="circular-chart">\r\n              <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"\r\n                fill="none" stroke="#eee" stroke-width="4" />\r\n              <path class="circle" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"\r\n                fill="none" [attr.stroke-dasharray]="getRemainingPercent(leave)" [attr.stroke]="leave.color"\r\n                stroke-width="4" stroke-linecap="round" />\r\n              <text x="18" y="20.35" class="percentage" text-anchor="middle" [attr.fill]="leave.color" font-size="7">\r\n                {{ getRemaining(leave) }}\r\n              </text>\r\n              <text x="18" y="26" text-anchor="middle" fill="#888" font-size="4">Remaining</text>\r\n            </svg>\r\n          </div>\r\n\r\n          <div>\r\n            <p class="mb-1 fw-medium">Used: {{ leave.used }}</p>\r\n            <p class="mb-0 fw-medium">Total: {{ leave.total }}</p>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div> -->\r\n\r\n', styles: ["/* src/employee-module/leave-module/leave-balance/leave-balance.css */\n.circular-chart {\n  display: block;\n  margin: 10px auto;\n  max-width: 100%;\n  transform-origin: center;\n}\n.circle-bg {\n  stroke: #eee;\n}\n.circle {\n  transition: stroke-dasharray 0.3s ease;\n}\n.important-notes-box {\n  border: 1px solid #d6e4ff;\n  background-color: #fff;\n  box-shadow: 0 0 4px rgba(0, 0, 0, 0.05);\n}\n.notes-list {\n  list-style-type: disc;\n  list-style-position: outside;\n  padding-left: 1.5rem;\n  margin: 0;\n  font-size: 16px;\n  color: #6f6c8f;\n}\n/*# sourceMappingURL=leave-balance.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveBalance, { className: "LeaveBalance", filePath: "src/employee-module/leave-module/leave-balance/leave-balance.ts", lineNumber: 11 });
})();
export {
  LeaveBalance
};
//# sourceMappingURL=chunk-C7UIWDOA.js.map
