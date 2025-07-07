import {
  COMPANY_BANNER,
  CookieService,
  Router,
  RouterOutlet,
  ToastrService
} from "./chunk-57NY4D3I.js";
import "./chunk-NIQOFRBQ.js";
import {
  FormsModule
} from "./chunk-L3ZNPKIF.js";
import {
  CommonModule
} from "./chunk-I3424TXH.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-IMQZYDDY.js";

// src/components/dashboard/dashboard.ts
var _forTrack0 = ($index, $item) => $item.name;
function Dashboard_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275listener("click", function Dashboard_For_7_Template_div_click_0_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectMenuItem(item_r2));
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275elementStart(2, "span", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275classMap(item_r2.active ? "bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)]  text-[var(--ACTION_BUTTON_TEXT_COLOR)]" : "text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]");
    \u0275\u0275advance();
    \u0275\u0275classMap("fas " + item_r2.icon + " mr-3");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.name);
  }
}
var Dashboard = class _Dashboard {
  toastr;
  router;
  cookieService;
  currentUser = "Admin";
  companyBanner = "";
  menuItems = [
    { icon: "fa-tachometer-alt", name: "Dashboard", active: true },
    { icon: "fa-users", name: "Employee Management", active: false },
    { icon: "fa-user-shield", name: "Admin Management", active: false },
    { icon: "fa-calendar-check", name: "Leave Management", active: false },
    { icon: "fa-calendar", name: "Holiday Management", active: false },
    { icon: "fa-chart-bar", name: "Reports & Analytics", active: false },
    { icon: "fa-bell", name: "Notifications", active: false },
    { icon: "fa-cog", name: "Settings", active: false }
  ];
  constructor(toastr, router, cookieService) {
    this.toastr = toastr;
    this.router = router;
    this.cookieService = cookieService;
  }
  ngOnInit() {
    this.companyBanner = COMPANY_BANNER;
  }
  addNewEmployee() {
    this.toastr.info("Add New Employee feature clicked", "Info");
  }
  selectMenuItem(item) {
    this.menuItems.forEach((menuItem) => menuItem.active = false);
    item.active = true;
    if (item.name === "Dashboard") {
      this.router.navigate(["/dashboard"]);
    } else {
      if (item.name === "Employee Management") {
        this.router.navigate(["/dashboard/employee"]).then((success) => {
          if (success) {
            this.toastr.success("Employee Management loaded", "Navigation");
          } else {
            this.toastr.error("Failed to load Employee Management", "Navigation Error");
          }
        });
      }
    }
  }
  logout() {
    this.cookieService.deleteAll();
    this.toastr.success("Logged out successfully", "Success");
    this.router.navigate(["/login"]);
  }
  viewProfile() {
    this.toastr.info("Profile view clicked", "Info");
  }
  viewNotifications() {
    this.toastr.info("Notifications clicked", "Info");
  }
  getActiveMenuItemName() {
    const activeItem = this.menuItems.find((item) => item.active);
    return activeItem ? activeItem.name : "Dashboard";
  }
  static \u0275fac = function Dashboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Dashboard)(\u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CookieService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Dashboard, selectors: [["app-dashboard"]], decls: 18, vars: 1, consts: [[1, "flex", "h-screen", "bg-[var(--BACKGROUND_COLOR)]"], [1, "w-64", "bg-[var(--THEME_COLOR_WHITE)]", "shadow-lg", "border-r", "border-[var(--BACKGROUND_COLOR)]"], [1, "p-6", "border-b", "border-[var(--BACKGROUND_COLOR)]"], [1, "flex", "items-center", "justify-center"], ["alt", "Acelucid Logo", 1, "h-10", "w-auto", 3, "src"], [1, "mt-6"], [1, "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", 3, "class"], [1, "flex-1", "flex", "flex-col"], [1, "bg-white", "shadow-sm", "border-b", "border-gray-200", "px-6", "py-4"], [1, "flex", "justify-between", "items-center"], [1, "text-gray-500", "text-sm"], [1, "flex", "items-center", "space-x-4"], [1, "text-gray-400", "hover:text-gray-600", 3, "click"], [1, "fas", "fa-bell", "pr-2", "fa-2x"], [1, "w-8", "h-8", "bg-gray-300", "rounded-full", "hover:bg-gray-400", "transition-colors", "relative", 2, "margin-top", "-10%", 3, "click"], [1, "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", 3, "click"], [1, "p-1"], [1, "font-medium"]], template: function Dashboard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "nav", 5);
      \u0275\u0275repeaterCreate(6, Dashboard_For_7_Template, 4, 5, "div", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 7)(9, "header", 8)(10, "div", 9)(11, "h1", 10);
      \u0275\u0275text(12, "Admin Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 11)(14, "button", 12);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_14_listener() {
        return ctx.viewNotifications();
      });
      \u0275\u0275element(15, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "button", 14);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_16_listener() {
        return ctx.viewProfile();
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(17, "router-outlet");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("src", ctx.companyBanner, \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.menuItems);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    RouterOutlet
  ], styles: ['\n\n.dashboard-container[_ngcontent-%COMP%] {\n  font-family: "Inter", sans-serif;\n}\n.metric-card[_ngcontent-%COMP%] {\n  transition: transform 0.2s ease-in-out;\n}\n.metric-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.sidebar-item[_ngcontent-%COMP%] {\n  transition: all 0.2s ease-in-out;\n}\n.sidebar-item[_ngcontent-%COMP%]:hover {\n  transform: translateX(4px);\n}\n#logo[_ngcontent-%COMP%] {\n  width: 70%;\n  height: 5vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n/*# sourceMappingURL=dashboard.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Dashboard, [{
    type: Component,
    args: [{ selector: "app-dashboard", imports: [
      CommonModule,
      FormsModule,
      RouterOutlet
    ], standalone: true, template: `<div class="flex h-screen bg-[var(--BACKGROUND_COLOR)]">
  <div class="w-64 bg-[var(--THEME_COLOR_WHITE)] shadow-lg border-r border-[var(--BACKGROUND_COLOR)]">
    <div class="p-6 border-b border-[var(--BACKGROUND_COLOR)]">
      <div class="flex items-center justify-center">
        <img [src]="companyBanner" alt="Acelucid Logo" class="h-10 w-auto">
      </div>
    </div>

    <nav class="mt-6">
      @for (item of menuItems; track item.name) {
        <div (click)="selectMenuItem(item)"
             [class]="item.active ? 'bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)]  text-[var(--ACTION_BUTTON_TEXT_COLOR)]' : 'text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]'"
             class="flex items-center px-6 py-3 cursor-pointer transition-colors gap-1">
          <i [class]="'fas ' + item.icon + ' mr-3'" class="p-1"></i>
          <span class="font-medium">{{ item.name }}</span>
        </div>
      }
    </nav>
  </div>

  <div class="flex-1 flex flex-col">
    <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div class="flex justify-between items-center">
        <h1 class="text-gray-500 text-sm">Admin Dashboard</h1>
        <div class="flex items-center space-x-4">
          <button (click)="viewNotifications()" class="text-gray-400 hover:text-gray-600">
            <i class="fas fa-bell pr-2 fa-2x"></i>
          </button>
          <button (click)="viewProfile()" class="w-8 h-8 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors relative" style="margin-top: -10%;"></button>
        </div>
      </div>
    </header>
    <router-outlet></router-outlet>
  </div>
</div>
`, styles: ['/* src/components/dashboard/dashboard.css */\n.dashboard-container {\n  font-family: "Inter", sans-serif;\n}\n.metric-card {\n  transition: transform 0.2s ease-in-out;\n}\n.metric-card:hover {\n  transform: translateY(-2px);\n}\n.sidebar-item {\n  transition: all 0.2s ease-in-out;\n}\n.sidebar-item:hover {\n  transform: translateX(4px);\n}\n#logo {\n  width: 70%;\n  height: 5vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n/*# sourceMappingURL=dashboard.css.map */\n'] }]
  }], () => [{ type: ToastrService }, { type: Router }, { type: CookieService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Dashboard, { className: "Dashboard", filePath: "src/components/dashboard/dashboard.ts", lineNumber: 18 });
})();
export {
  Dashboard
};
//# sourceMappingURL=chunk-K7F5WWR6.js.map
