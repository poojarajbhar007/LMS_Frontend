import {
  COMPANY_BANNER,
  CookieService
} from "./chunk-PCWN3WUK.js";
import {
  Router,
  RouterOutlet
} from "./chunk-7D4FL3FW.js";
import {
  ToastrService
} from "./chunk-L4RZCYHK.js";
import "./chunk-NIQOFRBQ.js";
import {
  CommonModule,
  FormsModule,
  NgIf
} from "./chunk-CI7BXLH4.js";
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IMQZYDDY.js";

// src/components/dashboard/dashboard.ts
var _forTrack0 = ($index, $item) => $item.name;
function Dashboard_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275listener("click", function Dashboard_For_7_Template_div_click_0_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectMenuItem(item_r2));
    });
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275elementStart(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275classMap(item_r2.active ? "bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)]  text-[var(--ACTION_BUTTON_TEXT_COLOR)]" : "text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]");
    \u0275\u0275advance();
    \u0275\u0275classMap("fa " + item_r2.icon + " mr-3");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.name);
  }
}
function Dashboard_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "button", 20);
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
    { icon: "fa-th-large", name: "Dashboard", active: true },
    { icon: "fa-user-group", name: "Employee Management", active: false },
    { icon: "fa-user-gear", name: "Admin Management", active: false },
    { icon: "fa-clipboard-check", name: "Leave Management", active: false },
    { icon: "fa-calendar-days", name: "Holiday Management", active: false },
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Dashboard, selectors: [["app-dashboard"]], decls: 19, vars: 3, consts: [[1, "flex", "h-screen", "bg-[var(--BACKGROUND_COLOR)]"], [1, "w-64", "bg-[var(--THEME_COLOR_WHITE)]", "shadow-lg", "border-r", "border-[var(--BACKGROUND_COLOR)]"], [1, "p-6", "border-b", "border-[var(--BACKGROUND_COLOR)]"], [1, "flex", "items-center", "justify-center"], ["alt", "Acelucid Logo", 1, "h-10", "w-auto", 3, "src"], [1, "mt-6"], [1, "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", 3, "class"], [1, "flex-1", "flex", "flex-col"], [1, "bg-white", "shadow-sm", "border-b", "border-gray-200", "px-6", "py-4"], [1, "flex", "justify-end"], [1, "flex", "items-center", "space-x-4"], [1, "text-gray-400", "hover:text-gray-600", 3, "click"], [1, "fas", "fa-bell", "pr-2", "fa-2x"], [1, "w-8", "h-8", "bg-gray-300", "rounded-full", "hover:bg-gray-400", "transition-colors", "relative", 2, "margin-top", "-10%", 3, "click"], [1, "avatar-placeholder"], ["class", "profile-dropdown-menu", 4, "ngIf"], [1, "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", 3, "click"], [1, "p-1"], [1, "font-medium"], [1, "profile-dropdown-menu"], [1, "dropdown-item", 3, "click"]], template: function Dashboard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "nav", 5);
      \u0275\u0275repeaterCreate(6, Dashboard_For_7_Template, 4, 5, "div", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 7)(9, "header", 8)(10, "div", 9)(11, "div", 10)(12, "button", 11);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_12_listener() {
        return ctx.viewNotifications();
      });
      \u0275\u0275element(13, "i", 12);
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
             [class]="item.active ? 'bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)]  text-[var(--ACTION_BUTTON_TEXT_COLOR)]' : 'text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]'"
             class="flex items-center px-6 py-3 cursor-pointer transition-colors gap-1">
          <i [class]="'fa ' + item.icon + ' mr-3'" class="p-1"></i>
          <span class="font-medium">{{ item.name }}</span>
        </div>
      }
    </nav>
  </div>

  <div class="flex-1 flex flex-col">
    <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div class="flex justify-end">
        <div class="flex items-center space-x-4">
          <button (click)="viewNotifications()" class="text-gray-400 hover:text-gray-600">
            <i class="fas fa-bell pr-2 fa-2x"></i>
          </button>
          <button (click)="viewProfile()" class="w-8 h-8 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors relative" style="margin-top: -10%;">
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
//# sourceMappingURL=chunk-32RNAUJF.js.map
