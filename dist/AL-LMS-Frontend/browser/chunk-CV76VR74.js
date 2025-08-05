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
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtext
} from "./chunk-B4KHZMIM.js";

// src/employee-module/leave-module/leave-tabs/leave-tabs.ts
var _c0 = () => ({ exact: true });
var LeaveTabs = class _LeaveTabs {
  static \u0275fac = function LeaveTabs_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LeaveTabs)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveTabs, selectors: [["app-leave-tabs"]], decls: 13, vars: 2, consts: [[1, "container", "d-flex", "justify-content-center", "mt-3", "mb-3"], [1, "nav", "nav-tabs", "custom-tab-container", "shadow-sm"], [1, "nav-item", "flex-fill", "text-center"], ["routerLink", "apply", "routerLinkActive", "active-tab", 1, "nav-link", "custom-tab", 3, "routerLinkActiveOptions"], ["routerLink", "pending", "routerLinkActive", "active-tab", 1, "nav-link", "custom-tab"], ["routerLink", "history", "routerLinkActive", "active-tab", 1, "nav-link", "custom-tab"], [1, "px-5"]], template: function LeaveTabs_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "ul", 1)(2, "li", 2)(3, "a", 3);
      \u0275\u0275text(4, "Apply Leave");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "li", 2)(6, "a", 4);
      \u0275\u0275text(7, "Pending");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "li", 2)(9, "a", 5);
      \u0275\u0275text(10, "History");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(11, "div", 6);
      \u0275\u0275element(12, "router-outlet");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(1, _c0));
    }
  }, dependencies: [RouterOutlet, RouterModule, RouterLink, RouterLinkActive], styles: ["\n\n.custom-tab-container[_ngcontent-%COMP%] {\n  width: 93%;\n  border: none;\n  background-color: #f1f1f1;\n  border-radius: 5px;\n  overflow: hidden;\n}\n.custom-tab[_ngcontent-%COMP%] {\n  padding: 12px 0;\n  border: none;\n  border-radius: 0 !important;\n  background-color: transparent;\n  color: black;\n  font-weight: 400;\n  transition: 0.3s ease;\n  font-size: 15px;\n}\n.custom-tab[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 0, 0, 0.05);\n}\n.active-tab[_ngcontent-%COMP%] {\n  background-color: #ff0000 !important;\n  color: #fff !important;\n  font-weight: bold;\n  box-shadow: 0 2px 6px rgba(255, 0, 0, 0.4);\n}\n/*# sourceMappingURL=leave-tabs.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveTabs, [{
    type: Component,
    args: [{ selector: "app-leave-tabs", imports: [RouterOutlet, RouterModule], template: '<div class="container d-flex justify-content-center mt-3 mb-3">\r\n  <ul class="nav nav-tabs custom-tab-container shadow-sm">\r\n    <li class="nav-item flex-fill text-center">\r\n      <a class="nav-link custom-tab" routerLink="apply" routerLinkActive="active-tab" [routerLinkActiveOptions]="{ exact: true }">Apply Leave</a>\r\n    </li>\r\n    <li class="nav-item flex-fill text-center">\r\n      <a class="nav-link custom-tab" routerLink="pending" routerLinkActive="active-tab">Pending</a>\r\n    </li>\r\n    <li class="nav-item flex-fill text-center">\r\n      <a class="nav-link custom-tab" routerLink="history" routerLinkActive="active-tab">History</a>\r\n    </li>\r\n  </ul>\r\n</div>\r\n\r\n<div class="px-5">\r\n<router-outlet></router-outlet>\r\n\r\n</div>\r\n', styles: ["/* src/employee-module/leave-module/leave-tabs/leave-tabs.css */\n.custom-tab-container {\n  width: 93%;\n  border: none;\n  background-color: #f1f1f1;\n  border-radius: 5px;\n  overflow: hidden;\n}\n.custom-tab {\n  padding: 12px 0;\n  border: none;\n  border-radius: 0 !important;\n  background-color: transparent;\n  color: black;\n  font-weight: 400;\n  transition: 0.3s ease;\n  font-size: 15px;\n}\n.custom-tab:hover {\n  background-color: rgba(0, 0, 0, 0.05);\n}\n.active-tab {\n  background-color: #ff0000 !important;\n  color: #fff !important;\n  font-weight: bold;\n  box-shadow: 0 2px 6px rgba(255, 0, 0, 0.4);\n}\n/*# sourceMappingURL=leave-tabs.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveTabs, { className: "LeaveTabs", filePath: "src/employee-module/leave-module/leave-tabs/leave-tabs.ts", lineNumber: 10 });
})();
export {
  LeaveTabs
};
//# sourceMappingURL=chunk-CV76VR74.js.map
