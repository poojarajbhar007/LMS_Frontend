import {
  LeavePolicyConfig,
  LeaveTypes
} from "./chunk-XNXA3EID.js";
import "./chunk-6IPS3YWG.js";
import "./chunk-7Q7OMA4L.js";
import "./chunk-XG54EVU5.js";
import {
  RouterModule
} from "./chunk-MZWXCUPA.js";
import "./chunk-36RF2Y5F.js";
import "./chunk-UN2J7ZDC.js";
import "./chunk-7BJ4YD7U.js";
import "./chunk-KFU36WNR.js";
import "./chunk-R3EPSYKJ.js";
import "./chunk-NTXSY4GD.js";
import "./chunk-VPLOUCWB.js";
import {
  CommonModule,
  NgIf
} from "./chunk-WFZDCTH6.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-B4KHZMIM.js";

// src/components/leave-management/leave-management.ts
function LeaveManagement_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "app-leave-types");
    \u0275\u0275elementContainerEnd();
  }
}
function LeaveManagement_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "app-leave-policy-config");
    \u0275\u0275elementContainerEnd();
  }
}
function LeaveManagement_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "h1", 8);
    \u0275\u0275text(2, "Leave Settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function LeaveManagement_ng_container_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "h1", 8);
    \u0275\u0275text(2, "Leave History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
var LeaveManagement = class _LeaveManagement {
  selectedPage = "leaveType";
  // default page shown
  selectPage(page, event) {
    event.preventDefault();
    this.selectedPage = page;
  }
  static \u0275fac = function LeaveManagement_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LeaveManagement)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveManagement, selectors: [["app-leave-management"]], decls: 21, vars: 44, consts: [[1, "admin-management-container", "px-10", "py-2"], [1, "text-3xl", "font-bold", "mb-0", 2, "color", "#ff1916"], [1, "text-[#6b7280]"], [1, "nav", "mb-3", "rounded", "p-2", 2, "background-color", "#f1f5f9", "display", "inline-flex"], ["href", "#", 1, "nav-link", "rounded", "px-4", "py-2", "w-45", "text-center", 3, "click"], [1, "row"], [1, "col-lg-12", "col-md-12", "p-0", "m-0"], [4, "ngIf"], [1, "h4", "mb-1"]], template: function LeaveManagement_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h2", 1);
      \u0275\u0275text(3, " Leave Management ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 2);
      \u0275\u0275text(5, " Manage leave types, policies, settings, and view history. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "nav", 3)(7, "a", 4);
      \u0275\u0275listener("click", function LeaveManagement_Template_a_click_7_listener($event) {
        ctx.selectedPage = "leaveType";
        return $event.preventDefault();
      });
      \u0275\u0275text(8, " Leave Types ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "a", 4);
      \u0275\u0275listener("click", function LeaveManagement_Template_a_click_9_listener($event) {
        ctx.selectedPage = "leavePolicy";
        return $event.preventDefault();
      });
      \u0275\u0275text(10, " Leave Policy ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "a", 4);
      \u0275\u0275listener("click", function LeaveManagement_Template_a_click_11_listener($event) {
        ctx.selectedPage = "leaveSettings";
        return $event.preventDefault();
      });
      \u0275\u0275text(12, " Leave Settings ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "a", 4);
      \u0275\u0275listener("click", function LeaveManagement_Template_a_click_13_listener($event) {
        ctx.selectedPage = "leaveHistory";
        return $event.preventDefault();
      });
      \u0275\u0275text(14, " Leave History ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 5)(16, "div", 6);
      \u0275\u0275template(17, LeaveManagement_ng_container_17_Template, 2, 0, "ng-container", 7)(18, LeaveManagement_ng_container_18_Template, 2, 0, "ng-container", 7)(19, LeaveManagement_ng_container_19_Template, 3, 0, "ng-container", 7)(20, LeaveManagement_ng_container_20_Template, 3, 0, "ng-container", 7);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275classProp("fw-semibold", ctx.selectedPage === "leaveType")("text-dark", ctx.selectedPage === "leaveType")("bg-white", ctx.selectedPage === "leaveType")("text-secondary", ctx.selectedPage !== "leaveType")("text-secondary", ctx.selectedPage !== "leaveType");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("fw-semibold", ctx.selectedPage === "leavePolicy")("text-dark", ctx.selectedPage === "leavePolicy")("bg-white", ctx.selectedPage === "leavePolicy")("text-secondary", ctx.selectedPage !== "leavePolicy")("text-secondary", ctx.selectedPage !== "leavePolicy");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("fw-semibold", ctx.selectedPage === "leaveSettings")("text-dark", ctx.selectedPage === "leaveSettings")("bg-white", ctx.selectedPage === "leaveSettings")("text-secondary", ctx.selectedPage !== "leaveSettings")("text-secondary", ctx.selectedPage !== "leaveSettings");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("fw-semibold", ctx.selectedPage === "leaveHistory")("text-dark", ctx.selectedPage === "leaveHistory")("bg-white", ctx.selectedPage === "leaveHistory")("text-secondary", ctx.selectedPage !== "leaveHistory")("text-secondary", ctx.selectedPage !== "leaveHistory");
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.selectedPage === "leaveType");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedPage === "leavePolicy");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedPage === "leaveSettings");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedPage === "leaveHistory");
    }
  }, dependencies: [RouterModule, LeaveTypes, CommonModule, NgIf, LeavePolicyConfig], styles: ["\n\n.nav-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #0d6efd;\n  outline-offset: 2px;\n  text-decoration: none;\n  transform: none !important;\n}\n/*# sourceMappingURL=leave-management.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveManagement, [{
    type: Component,
    args: [{ selector: "app-leave-management", imports: [RouterModule, LeaveTypes, CommonModule, LeavePolicyConfig], template: `<!--  main container for admin management -->\r
<div class="admin-management-container px-10 py-2">\r
  <!-- header Section -->\r
  <div>\r
    <h2 class="text-3xl font-bold mb-0" style="color: #ff1916">\r
      Leave Management\r
    </h2>\r
    <p class="text-[#6b7280]">\r
      Manage leave types, policies, settings, and view history.\r
    </p>\r
  </div>\r
\r
  <nav class="nav mb-3 rounded p-2" style="background-color:#f1f5f9; display:inline-flex;">\r
    <a href="#" class="nav-link rounded px-4 py-2 w-45 text-center " (click)="selectedPage = 'leaveType'; $event.preventDefault()"\r
      [class.fw-semibold]="selectedPage === 'leaveType'" [class.text-dark]="selectedPage === 'leaveType'"\r
      [class.bg-white]="selectedPage === 'leaveType'" [class.text-secondary]="selectedPage !== 'leaveType'"\r
      [class.text-secondary]="selectedPage !== 'leaveType'">\r
      Leave Types\r
    </a>\r
\r
    <a href="#" class="nav-link rounded px-4 py-2 w-45 text-center"\r
      (click)="selectedPage = 'leavePolicy'; $event.preventDefault()"\r
      [class.fw-semibold]="selectedPage === 'leavePolicy'" [class.text-dark]="selectedPage === 'leavePolicy'"\r
      [class.bg-white]="selectedPage === 'leavePolicy'" [class.text-secondary]="selectedPage !== 'leavePolicy'"\r
      [class.text-secondary]="selectedPage !== 'leavePolicy'">\r
      Leave Policy\r
    </a>\r
\r
    <a href="#" class="nav-link rounded px-4 py-2 w-45 text-center"\r
      (click)="selectedPage = 'leaveSettings'; $event.preventDefault()"\r
      [class.fw-semibold]="selectedPage === 'leaveSettings'" [class.text-dark]="selectedPage === 'leaveSettings'"\r
      [class.bg-white]="selectedPage === 'leaveSettings'" [class.text-secondary]="selectedPage !== 'leaveSettings'"\r
      [class.text-secondary]="selectedPage !== 'leaveSettings'">\r
      Leave Settings\r
    </a>\r
\r
    <a href="#" class="nav-link rounded px-4 py-2 w-45 text-center"\r
      (click)="selectedPage = 'leaveHistory'; $event.preventDefault()"\r
      [class.fw-semibold]="selectedPage === 'leaveHistory'" [class.text-dark]="selectedPage === 'leaveHistory'"\r
      [class.bg-white]="selectedPage === 'leaveHistory'" [class.text-secondary]="selectedPage !== 'leaveHistory'"\r
      [class.text-secondary]="selectedPage !== 'leaveHistory'">\r
      Leave History\r
    </a>\r
  </nav>\r
\r
\r
\r
  <div class="row">\r
    <div class="col-lg-12 col-md-12 p-0 m-0">\r
      <ng-container *ngIf="selectedPage === 'leaveType'">\r
        <app-leave-types></app-leave-types>\r
      </ng-container>\r
\r
      <ng-container *ngIf="selectedPage === 'leavePolicy'">\r
        <app-leave-policy-config></app-leave-policy-config>\r
      </ng-container>\r
\r
      <ng-container *ngIf="selectedPage === 'leaveSettings'">\r
        <h1 class="h4 mb-1">Leave Settings</h1>\r
      </ng-container>\r
\r
      <ng-container *ngIf="selectedPage === 'leaveHistory'">\r
        <h1 class="h4 mb-1">Leave History</h1>\r
      </ng-container>\r
    </div>\r
  </div>\r
\r
</div>`, styles: ["/* src/components/leave-management/leave-management.css */\n.nav-link:focus-visible {\n  outline: 2px solid #0d6efd;\n  outline-offset: 2px;\n  text-decoration: none;\n  transform: none !important;\n}\n/*# sourceMappingURL=leave-management.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveManagement, { className: "LeaveManagement", filePath: "src/components/leave-management/leave-management.ts", lineNumber: 13 });
})();
export {
  LeaveManagement
};
//# sourceMappingURL=chunk-GV2RPPAA.js.map
