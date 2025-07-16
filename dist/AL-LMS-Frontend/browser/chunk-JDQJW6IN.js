import {
  FormsModule
} from "./chunk-G2WBTRTS.js";
import {
  COMPANY_BANNER
} from "./chunk-INDIXEVP.js";
import {
  CookieService
} from "./chunk-K6QY5S3D.js";
import {
  Router,
  RouterOutlet
} from "./chunk-KULC5E4C.js";
import {
  ToastrService
} from "./chunk-6W7XB6RC.js";
import "./chunk-NIQOFRBQ.js";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-SLMQWO3C.js";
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
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-KVOD6I4T.js";

// src/components/dashboard/dashboard.ts
var _c0 = (a0, a1) => ({ "bg-[#ffe6e6] text-[var(--THEME_COLOR_RED)]": a0, "text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]": a1 });
var _forTrack0 = ($index, $item) => $item.name;
function Dashboard_For_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 20);
  }
}
function Dashboard_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275listener("click", function Dashboard_For_7_Template_div_click_0_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectMenuItem(item_r2));
    });
    \u0275\u0275template(1, Dashboard_For_7_div_1_Template, 1, 0, "div", 17);
    \u0275\u0275element(2, "img", 18);
    \u0275\u0275elementStart(3, "span", 19);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(5, _c0, item_r2.active, !item_r2.active));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r2.active);
    \u0275\u0275advance();
    \u0275\u0275property("src", "assets/images/adminDashboardIcons/" + item_r2.icon + (item_r2.active ? "Active" : "") + ".svg", \u0275\u0275sanitizeUrl)("alt", item_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.name);
  }
}
function Dashboard_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "button", 22);
    \u0275\u0275listener("click", function Dashboard_div_17_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.logoutAndCloseDropdown());
    });
    \u0275\u0275text(2, "Logout");
    \u0275\u0275elementEnd()();
  }
}
var Dashboard = class _Dashboard {
  toastr;
  router;
  cookieService;
  currentUser = "Admin";
  companyBanner = "";
  showProfileDropdown = false;
  menuItems = [
    { icon: "Dashboard", name: "Dashboard", active: true },
    { icon: "Employee", name: "Employee Management", active: false },
    { icon: "Admin", name: "Admin Management", active: false },
    { icon: "Leave", name: "Leave Management", active: false },
    { icon: "Calender", name: "Holiday Management", active: false },
    { icon: "Report", name: "Reports & Analytics", active: false },
    { icon: "Notification", name: "Notifications", active: false },
    { icon: "Settings", name: "Settings", active: false }
  ];
  constructor(toastr, router, cookieService) {
    this.toastr = toastr;
    this.router = router;
    this.cookieService = cookieService;
  }
  ngOnInit() {
    this.companyBanner = COMPANY_BANNER;
    const user = this.cookieService.get("loggedInUser");
    if (user) {
      this.currentUser = JSON.parse(user).name;
    } else {
      this.currentUser = "Admin";
    }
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
    this.showProfileDropdown = !this.showProfileDropdown;
  }
  logoutAndCloseDropdown() {
    this.showProfileDropdown = false;
    this.logout();
  }
  viewNotifications() {
    this.toastr.info("Notifications clicked", "Info");
  }
  getActiveMenuItemName() {
    const activeItem = this.menuItems.find((item) => item.active);
    return activeItem ? activeItem.name : "Dashboard";
  }
  getInitials(name) {
    return name.split(" ").map((word) => word.charAt(0)).join("").toUpperCase().substring(0, 2);
  }
  static \u0275fac = function Dashboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Dashboard)(\u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CookieService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Dashboard, selectors: [["app-dashboard"]], decls: 19, vars: 3, consts: [[1, "flex", "h-screen", "bg-[var(--BACKGROUND_COLOR)]"], [1, "w-64", "bg-[var(--THEME_COLOR_WHITE)]", "shadow-lg", "border-r", "border-[var(--BACKGROUND_COLOR)]"], [1, "p-6", "border-b", "border-[var(--BACKGROUND_COLOR)]"], [1, "flex", "items-center", "justify-center"], ["alt", "Acelucid Logo", 1, "h-10", "w-auto", 3, "src"], [1, "mt-6"], [1, "relative", "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", 3, "ngClass"], [1, "flex-1", "flex", "flex-col"], [1, "bg-white", "shadow-sm", "border-b", "border-gray-200", "px-6", "py-4"], [1, "flex", "justify-end"], [1, "flex", "items-center", "space-x-4", "pr-4"], [1, "text-gray-400", "hover:text-gray-600", 3, "click"], ["src", "assets/images/topBarNotification.svg", "alt", "Notifications", 1, "pr-2"], [1, "w-8", "h-8", "bg-gray-300", "rounded-full", "hover:bg-gray-400", "transition-colors", "relative", 2, "background", "transparent", 3, "click"], [1, "avatar-placeholder"], ["class", "profile-dropdown-menu", 4, "ngIf"], [1, "relative", "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", 3, "click", "ngClass"], ["class", "absolute left-0 top-0 h-full w-1 bg-[var(--THEME_COLOR_RED)] rounded-r-3xl", 4, "ngIf"], [1, "menu-icon", "mr-3", "p-1", 2, "width", "24px", "height", "24px", 3, "src", "alt"], [1, "font-medium"], [1, "absolute", "left-0", "top-0", "h-full", "w-1", "bg-[var(--THEME_COLOR_RED)]", "rounded-r-3xl"], [1, "profile-dropdown-menu"], [1, "dropdown-item", 3, "click"]], template: function Dashboard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "nav", 5);
      \u0275\u0275repeaterCreate(6, Dashboard_For_7_Template, 5, 8, "div", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 7)(9, "header", 8)(10, "div", 9)(11, "div", 10)(12, "button", 11);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_12_listener() {
        return ctx.viewNotifications();
      });
      \u0275\u0275element(13, "img", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 13);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_14_listener() {
        return ctx.viewProfile();
      });
      \u0275\u0275elementStart(15, "div", 14);
      \u0275\u0275text(16);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(17, Dashboard_div_17_Template, 3, 0, "div", 15);
      \u0275\u0275element(18, "router-outlet");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("src", ctx.companyBanner, \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.menuItems);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1(" ", ctx.getInitials(ctx.currentUser), " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showProfileDropdown);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    NgIf,
    FormsModule,
    RouterOutlet
  ], styles: ['\n\n.dashboard-container[_ngcontent-%COMP%] {\n  font-family: "Inter", sans-serif;\n}\n.metric-card[_ngcontent-%COMP%] {\n  transition: transform 0.2s ease-in-out;\n}\n.metric-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.sidebar-item[_ngcontent-%COMP%] {\n  transition: all 0.2s ease-in-out;\n}\n.sidebar-item[_ngcontent-%COMP%]:hover {\n  transform: translateX(4px);\n}\n#logo[_ngcontent-%COMP%] {\n  width: 70%;\n  height: 5vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.avatar-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  background-color: #e5e7eb;\n  border: 2px solid #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.profile-dropdown-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 56px;\n  right: 32px;\n  background: #fff;\n  border-radius: 8px;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);\n  min-width: 120px;\n  z-index: 100;\n  padding: 8px 0;\n  display: flex;\n  flex-direction: column;\n}\n.dropdown-item[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  background: none;\n  border: none;\n  text-align: left;\n  width: 100%;\n  font-size: 1rem;\n  color: #b40606;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.dropdown-item[_ngcontent-%COMP%]:hover {\n  background: #f5f5f5;\n}\n/*# sourceMappingURL=dashboard.css.map */'] });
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
          class="relative flex items-center px-6 py-3 cursor-pointer transition-colors gap-1"
          [ngClass]="{
            'bg-[#ffe6e6] text-[var(--THEME_COLOR_RED)]': item.active,
            'text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]': !item.active
          }">

          <div *ngIf="item.active"
          class="absolute left-0 top-0 h-full w-1 bg-[var(--THEME_COLOR_RED)] rounded-r-3xl"></div>

            <img 
              [src]="'assets/images/adminDashboardIcons/' + item.icon + (item.active ? 'Active' : '') + '.svg'"
              [alt]="item.name"
              class="menu-icon mr-3 p-1"
              style="width: 24px; height: 24px;" />

            <span class="font-medium">{{ item.name }}</span>
        </div>
      }
    </nav>
  </div>

  <div class="flex-1 flex flex-col">
    <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div class="flex justify-end">
        <div class="flex items-center space-x-4 pr-4">
          <button (click)="viewNotifications()" class="text-gray-400 hover:text-gray-600">
            <img src="assets/images/topBarNotification.svg" alt="Notifications" class="pr-2" />
          </button>
          <button (click)="viewProfile()" class="w-8 h-8 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors relative" style="background: transparent">
            <div class="avatar-placeholder">
              {{ getInitials(currentUser) }}
            </div>
          </button>
        </div>
      </div>
    </header>
    <div *ngIf="showProfileDropdown" class="profile-dropdown-menu">
      <button (click)="logoutAndCloseDropdown()" class="dropdown-item">Logout</button>
    </div>
    <router-outlet></router-outlet>
  </div>
</div>
`, styles: ['/* src/components/dashboard/dashboard.css */\n.dashboard-container {\n  font-family: "Inter", sans-serif;\n}\n.metric-card {\n  transition: transform 0.2s ease-in-out;\n}\n.metric-card:hover {\n  transform: translateY(-2px);\n}\n.sidebar-item {\n  transition: all 0.2s ease-in-out;\n}\n.sidebar-item:hover {\n  transform: translateX(4px);\n}\n#logo {\n  width: 70%;\n  height: 5vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.avatar-placeholder {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  background-color: #e5e7eb;\n  border: 2px solid #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.profile-dropdown-menu {\n  position: absolute;\n  top: 56px;\n  right: 32px;\n  background: #fff;\n  border-radius: 8px;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);\n  min-width: 120px;\n  z-index: 100;\n  padding: 8px 0;\n  display: flex;\n  flex-direction: column;\n}\n.dropdown-item {\n  padding: 10px 20px;\n  background: none;\n  border: none;\n  text-align: left;\n  width: 100%;\n  font-size: 1rem;\n  color: #b40606;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.dropdown-item:hover {\n  background: #f5f5f5;\n}\n/*# sourceMappingURL=dashboard.css.map */\n'] }]
  }], () => [{ type: ToastrService }, { type: Router }, { type: CookieService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Dashboard, { className: "Dashboard", filePath: "src/components/dashboard/dashboard.ts", lineNumber: 18 });
})();
export {
  Dashboard
};
//# sourceMappingURL=chunk-JDQJW6IN.js.map
