import {
  CommonModule,
  NgForOf
} from "./chunk-DPLDE4LR.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-DAHV56RU.js";

// src/employee-module/leave-module/leave-balance/leave-balance.ts
function LeaveBalance_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12)(2, "div", 13)(3, "h5", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 15);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 16)(8, "div", 17);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(9, "svg", 18);
    \u0275\u0275element(10, "path", 19)(11, "path", 20);
    \u0275\u0275elementStart(12, "text", 21);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "text", 22);
    \u0275\u0275text(15, "Remaining");
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(16, "div")(17, "p", 23);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 24);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const leave_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-radius", 20, "px")("background-color", leave_r1.background);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(leave_r1.type);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", leave_r1.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(leave_r1.code);
    \u0275\u0275advance(5);
    \u0275\u0275attribute("stroke-dasharray", ctx_r1.getRemainingPercent(leave_r1))("stroke", leave_r1.color);
    \u0275\u0275advance();
    \u0275\u0275attribute("fill", leave_r1.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getRemaining(leave_r1), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Used: ", leave_r1.used);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Total: ", leave_r1.total);
  }
}
function LeaveBalance_li_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const note_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(note_r3);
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveBalance, selectors: [["app-leave-balance"]], decls: 14, vars: 2, consts: [[1, "container", "py-1", "px-5"], [1, "r-color", 2, "font-weight", "600"], [1, "text-muted"], [1, "row"], ["class", "col-12 col-sm-6 col-md-4 d-flex justify-content-center p-2", 4, "ngFor", "ngForOf"], [1, "card", "shadow-sm", "mt-5", "p-4"], [1, "d-flex", "align-items-center", "mb-3"], [1, "bi", "bi-info-circle-fill", "text-danger", "me-2"], [1, "fw-bold"], [1, "notes-list", "ps-3", "m-0"], [4, "ngFor", "ngForOf"], [1, "col-12", "col-sm-6", "col-md-4", "d-flex", "justify-content-center", "p-2"], [1, "card", "p-3", "shadow-sm", "w-100"], [1, "d-flex", "justify-content-between", "align-items-start"], [1, "fw-medium", "mb-2"], [1, "badge", "text-white", "rounded-pill"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "position-relative", "me-3"], ["width", "144", "height", "144", "viewBox", "0 0 36 36", 1, "circular-chart"], ["d", "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831", "fill", "none", "stroke", "#eee", "stroke-width", "4", 1, "circle-bg"], ["d", "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831", "fill", "none", "stroke-width", "4", "stroke-linecap", "round", 1, "circle"], ["x", "18", "y", "20.35", "text-anchor", "middle", "font-size", "7", 1, "percentage"], ["x", "18", "y", "26", "text-anchor", "middle", "fill", "#888", "font-size", "4"], [1, "mb-1", "fw-medium"], [1, "mb-0", "fw-medium"]], template: function LeaveBalance_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
      \u0275\u0275text(2, "Leave Balance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p", 2);
      \u0275\u0275text(4, "View your current leave entitlements and usage");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 3);
      \u0275\u0275template(6, LeaveBalance_div_6_Template, 21, 14, "div", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6);
      \u0275\u0275element(9, "i", 7);
      \u0275\u0275elementStart(10, "strong", 8);
      \u0275\u0275text(11, "Important Notes");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "ul", 9);
      \u0275\u0275template(13, LeaveBalance_li_13_Template, 2, 1, "li", 10);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("ngForOf", ctx.leaveStats);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngForOf", ctx.importantNotes);
    }
  }, dependencies: [CommonModule, NgForOf], styles: ["\n\n.circular-chart[_ngcontent-%COMP%] {\n  display: block;\n  margin: 10px auto;\n  max-width: 100%;\n  transform-origin: center;\n}\n.circle-bg[_ngcontent-%COMP%] {\n  stroke: #eee;\n}\n.circle[_ngcontent-%COMP%] {\n  transition: stroke-dasharray 0.3s ease;\n}\n.important-notes-box[_ngcontent-%COMP%] {\n  border: 1px solid #d6e4ff;\n  background-color: #fff;\n  box-shadow: 0 0 4px rgba(0, 0, 0, 0.05);\n}\n.notes-list[_ngcontent-%COMP%] {\n  list-style-type: disc;\n  list-style-position: outside;\n  padding-left: 1.5rem;\n  margin: 0;\n  font-size: 16px;\n  color: #6f6c8f;\n}\n/*# sourceMappingURL=leave-balance.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveBalance, [{
    type: Component,
    args: [{ selector: "app-leave-balance", imports: [CommonModule], template: '<div class="container py-1 px-5">\r\n  <h2 class=" r-color" style="font-weight: 600;">Leave Balance</h2>\r\n  <p class="text-muted">View your current leave entitlements and usage</p>\r\n\r\n  <div class="row ">\r\n    <div class="col-12 col-sm-6 col-md-4 d-flex justify-content-center p-2" *ngFor="let leave of leaveStats">\r\n      <div class="card p-3  shadow-sm w-100" [style.border-radius.px]="20" [style.background-color]="leave.background">\r\n\r\n        <div class="d-flex justify-content-between align-items-start">\r\n          <h5 class="fw-medium mb-2">{{ leave.type }}</h5>\r\n          <span [style.background-color]="leave.color" class="badge  text-white rounded-pill">{{ leave.code }}</span>\r\n        </div>\r\n\r\n        <div class="d-flex align-items-center justify-content-between">\r\n          <div class="position-relative me-3">\r\n            <svg width="144" height="144" viewBox="0 0 36 36" class="circular-chart">\r\n              <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"\r\n                fill="none" stroke="#eee" stroke-width="4" />\r\n              <path class="circle" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"\r\n                fill="none" [attr.stroke-dasharray]="getRemainingPercent(leave)" [attr.stroke]="leave.color"\r\n                stroke-width="4" stroke-linecap="round" />\r\n              <text x="18" y="20.35" class="percentage" text-anchor="middle" [attr.fill]="leave.color" font-size="7">\r\n                {{ getRemaining(leave) }}\r\n              </text>\r\n              <text x="18" y="26" text-anchor="middle" fill="#888" font-size="4">Remaining</text>\r\n            </svg>\r\n          </div>\r\n\r\n          <div>\r\n            <p class="mb-1 fw-medium">Used: {{ leave.used }}</p>\r\n            <p class="mb-0 fw-medium">Total: {{ leave.total }}</p>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <!-- Notes -->\r\n  <div class="card shadow-sm mt-5 p-4">\r\n    <div class="d-flex align-items-center mb-3">\r\n      <i class="bi bi-info-circle-fill text-danger me-2"></i>\r\n      <strong class="fw-bold">Important Notes</strong>\r\n    </div>\r\n\r\n    <ul class="notes-list ps-3 m-0">\r\n      <li *ngFor="let note of importantNotes">{{ note }}</li>\r\n    </ul>\r\n  </div>', styles: ["/* src/employee-module/leave-module/leave-balance/leave-balance.css */\n.circular-chart {\n  display: block;\n  margin: 10px auto;\n  max-width: 100%;\n  transform-origin: center;\n}\n.circle-bg {\n  stroke: #eee;\n}\n.circle {\n  transition: stroke-dasharray 0.3s ease;\n}\n.important-notes-box {\n  border: 1px solid #d6e4ff;\n  background-color: #fff;\n  box-shadow: 0 0 4px rgba(0, 0, 0, 0.05);\n}\n.notes-list {\n  list-style-type: disc;\n  list-style-position: outside;\n  padding-left: 1.5rem;\n  margin: 0;\n  font-size: 16px;\n  color: #6f6c8f;\n}\n/*# sourceMappingURL=leave-balance.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveBalance, { className: "LeaveBalance", filePath: "src/employee-module/leave-module/leave-balance/leave-balance.ts", lineNumber: 10 });
})();
export {
  LeaveBalance
};
//# sourceMappingURL=chunk-4QQZ4VMT.js.map
