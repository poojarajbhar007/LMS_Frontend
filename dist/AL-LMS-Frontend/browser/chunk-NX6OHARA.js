import {
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet
} from "./chunk-MZWXCUPA.js";
import "./chunk-R3EPSYKJ.js";
import "./chunk-NTXSY4GD.js";
import "./chunk-WFZDCTH6.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-B4KHZMIM.js";

// src/employee-module/leave-module/team-on-leave/team-on-leave.ts
var TeamOnLeave = class _TeamOnLeave {
  static \u0275fac = function TeamOnLeave_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamOnLeave)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TeamOnLeave, selectors: [["app-team-on-leave"]], decls: 10, vars: 0, consts: [[1, "px-5", "d-flex", "justify-content-center", "mt-3", "mb-3"], [1, "nav", "nav-tabs", "custom-tab-container", "shadow-sm"], [1, "nav-item", "flex-fill", "text-center"], ["routerLink", "pending", "routerLinkActive", "active-tab", 1, "nav-link", "custom-tab"], ["routerLink", "history", "routerLinkActive", "active-tab", 1, "nav-link", "custom-tab"], [1, "px-5"]], template: function TeamOnLeave_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "ul", 1)(2, "li", 2)(3, "a", 3);
      \u0275\u0275text(4, "Pending");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "li", 2)(6, "a", 4);
      \u0275\u0275text(7, "History");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(8, "div", 5);
      \u0275\u0275element(9, "router-outlet");
      \u0275\u0275elementEnd();
    }
  }, dependencies: [RouterModule, RouterOutlet, RouterLink, RouterLinkActive], styles: ["\n\n.custom-tab-container[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  background-color: #f1f1f1;\n  border-radius: 5px;\n  overflow: hidden;\n}\n.custom-tab[_ngcontent-%COMP%] {\n  padding: 12px 0;\n  border: none;\n  border-radius: 0 !important;\n  background-color: transparent;\n  color: black;\n  font-weight: 400;\n  transition: 0.3s ease;\n  font-size: 15px;\n}\n.custom-tab[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 0, 0, 0.05);\n}\n.active-tab[_ngcontent-%COMP%] {\n  background-color: #ff0000 !important;\n  color: #fff !important;\n  font-weight: bold;\n  box-shadow: 0 2px 6px rgba(255, 0, 0, 0.4);\n}\n/*# sourceMappingURL=team-on-leave.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TeamOnLeave, [{
    type: Component,
    args: [{ selector: "app-team-on-leave", imports: [RouterModule], template: '<div class=" px-5 d-flex justify-content-center mt-3 mb-3">\r\n  <ul class="nav nav-tabs custom-tab-container shadow-sm">\r\n    <li class="nav-item flex-fill text-center">\r\n      <a class="nav-link custom-tab" routerLink="pending" routerLinkActive="active-tab">Pending</a>\r\n    </li>\r\n    <li class="nav-item flex-fill text-center">\r\n      <a class="nav-link custom-tab" routerLink="history" routerLinkActive="active-tab">History</a>\r\n    </li>\r\n  </ul>\r\n</div>\r\n\r\n<div class="px-5">\r\n<router-outlet></router-outlet>\r\n\r\n</div>\r\n', styles: ["/* src/employee-module/leave-module/team-on-leave/team-on-leave.css */\n.custom-tab-container {\n  width: 100%;\n  border: none;\n  background-color: #f1f1f1;\n  border-radius: 5px;\n  overflow: hidden;\n}\n.custom-tab {\n  padding: 12px 0;\n  border: none;\n  border-radius: 0 !important;\n  background-color: transparent;\n  color: black;\n  font-weight: 400;\n  transition: 0.3s ease;\n  font-size: 15px;\n}\n.custom-tab:hover {\n  background-color: rgba(0, 0, 0, 0.05);\n}\n.active-tab {\n  background-color: #ff0000 !important;\n  color: #fff !important;\n  font-weight: bold;\n  box-shadow: 0 2px 6px rgba(255, 0, 0, 0.4);\n}\n/*# sourceMappingURL=team-on-leave.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TeamOnLeave, { className: "TeamOnLeave", filePath: "src/employee-module/leave-module/team-on-leave/team-on-leave.ts", lineNumber: 10 });
})();
export {
  TeamOnLeave
};
//# sourceMappingURL=chunk-NX6OHARA.js.map
