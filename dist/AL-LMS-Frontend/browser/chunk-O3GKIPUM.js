import {
  COMPANY_BANNER
} from "./chunk-INDIXEVP.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-7Q7OMA4L.js";
import {
  CookieService
} from "./chunk-3CYZYI2Z.js";
import {
  Router,
  RouterOutlet
} from "./chunk-MZWXCUPA.js";
import "./chunk-KFU36WNR.js";
import {
  ToastrService
} from "./chunk-YZKQBCFX.js";
import "./chunk-R3EPSYKJ.js";
import "./chunk-NTXSY4GD.js";
import "./chunk-NIQOFRBQ.js";
import {
  FormsModule
} from "./chunk-VPLOUCWB.js";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-WFZDCTH6.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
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
} from "./chunk-B4KHZMIM.js";

// src/components/dashboard/dashboard.ts
var _c0 = (a0) => ({ "collapsed": a0 });
var _c1 = (a0) => ({ "companySideBanner": a0 });
var _c2 = (a0) => ({ "expanded": a0 });
var _c3 = (a0, a1) => ({ "bg-[#ffe6e6] text-[var(--THEME_COLOR_RED)]": a0, "text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]": a1 });
var _forTrack0 = ($index, $item) => $item.name;
function Dashboard_img_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 18);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.companyBanner, \u0275\u0275sanitizeUrl);
  }
}
function Dashboard_img_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 19);
  }
}
function Dashboard_For_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 24);
  }
}
function Dashboard_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275listener("click", function Dashboard_For_12_Template_div_click_0_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectMenuItem(item_r3));
    });
    \u0275\u0275template(1, Dashboard_For_12_div_1_Template, 1, 0, "div", 21);
    \u0275\u0275element(2, "img", 22);
    \u0275\u0275elementStart(3, "span", 23);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(5, _c3, item_r3.active, !item_r3.active));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r3.active);
    \u0275\u0275advance();
    \u0275\u0275property("src", "assets/images/adminDashboardIcons/" + item_r3.icon + (item_r3.active ? "Active" : "") + ".svg", \u0275\u0275sanitizeUrl)("alt", item_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.name);
  }
}
function Dashboard_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "button", 26);
    \u0275\u0275listener("click", function Dashboard_div_22_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.logoutAndCloseDropdown());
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
  isSidebarCollapsed = false;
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
    const currentUrl = this.router.url;
    this.menuItems.forEach((item) => {
      if (item.name === "Dashboard" && /^\/dashboard(\/home)?\/?$/.test(currentUrl) || item.name === "Employee Management" && currentUrl.startsWith("/dashboard/employee") || item.name === "Admin Management" && currentUrl.startsWith("/dashboard/admin") || item.name === "Leave Management" && currentUrl.startsWith("/dashboard/leave") || item.name === "Holiday Management" && currentUrl.startsWith("/dashboard/holiday") || item.name === "Reports & Analytics" && currentUrl.startsWith("/dashboard/reports") || item.name === "Notifications" && currentUrl.startsWith("/dashboard/notifications") || item.name === "Settings" && currentUrl.startsWith("/dashboard/settings")) {
        item.active = true;
      } else {
        item.active = false;
      }
    });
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
            if (this.getActiveMenuItemName() !== "Employee Management") {
              this.toastr.error("Failed to load Employee Management", "Navigation Error");
            }
          }
        });
      }
      if (item.name === "Admin Management") {
        this.router.navigate(["/dashboard/admin"]).then((success) => {
          if (success) {
          } else {
            if (this.getActiveMenuItemName() !== "Admin Management") {
              this.toastr.error("Failed to load Admin Management", "Navigation Error");
            }
          }
        });
      }
      if (item.name === "Leave Management") {
        this.router.navigate(["/dashboard/leave"]).then((success) => {
          if (success) {
          } else {
            if (this.getActiveMenuItemName() !== "Leave Management") {
              this.toastr.error("Failed to load Leave Management", "Navigation Error");
            }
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
  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
  static \u0275fac = function Dashboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Dashboard)(\u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CookieService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Dashboard, selectors: [["app-dashboard"]], decls: 24, vars: 21, consts: [[1, "flex", "h-screen", "bg-[var(--BACKGROUND_COLOR)]"], [1, "sideNav", "w-64", "bg-[var(--THEME_COLOR_WHITE)]", "shadow-lg", "border-r", "border-[var(--BACKGROUND_COLOR)]", 3, "ngClass"], [1, "p-6", "border-[var(--BACKGROUND_COLOR)]", "flex", "gap-2"], [1, "flex", "items-center", "justify-center", 3, "ngClass"], ["alt", "Acelucid Logo", "class", "h-10 w-auto sidebar-logo", 3, "src", 4, "ngIf"], ["src", "assets/AL.svg", "alt", "AL Logo", "class", "h-9 p-1 w-auto sidebar-logo", 4, "ngIf"], ["mat-icon-button", "", 1, "sidebar-toggle-btn", 2, "border", "0px", 3, "click", "ngClass"], [2, "margin-top", "25%"], [1, "relative", "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", "sideNavel-item", 3, "ngClass"], [1, "flex-1", "flex", "flex-col", 3, "ngClass"], [1, "bg-white", "shadow-sm", "border-b", "border-gray-200", "px-6", "py-3", 3, "ngClass"], [1, "flex", "justify-end"], [1, "flex", "items-center", "space-x-6", "pr-6"], [1, "text-gray-400", "hover:text-gray-600", 3, "click"], ["src", "assets/images/topBarNotification.svg", "alt", "Notifications", 1, "pr-4", "h-[3vh]"], [1, "w-8", "h-8", "bg-gray-300", "rounded-full", "hover:bg-gray-400", "transition-colors", "relative", 2, "background", "transparent", 3, "click"], [1, "avatar-placeholder"], ["class", "profile-dropdown-menu", 4, "ngIf"], ["alt", "Acelucid Logo", 1, "h-10", "w-auto", "sidebar-logo", 3, "src"], ["src", "assets/AL.svg", "alt", "AL Logo", 1, "h-9", "p-1", "w-auto", "sidebar-logo"], [1, "relative", "flex", "items-center", "px-6", "py-3", "cursor-pointer", "transition-colors", "gap-1", "sideNavel-item", 3, "click", "ngClass"], ["class", "absolute left-0 top-0 h-full w-1 bg-[var(--THEME_COLOR_RED)] rounded-r-3xl", 4, "ngIf"], [1, "menu-icon", "mr-3", "p-1", "icons-dashboard", 2, "width", "24px", "height", "24px", 3, "src", "alt"], [1, "font-medium", "menu-text"], [1, "absolute", "left-0", "top-0", "h-full", "w-1", "bg-[var(--THEME_COLOR_RED)]", "rounded-r-3xl"], [1, "profile-dropdown-menu"], [1, "dropdown-item", 3, "click"]], template: function Dashboard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275template(4, Dashboard_img_4_Template, 1, 1, "img", 4)(5, Dashboard_img_5_Template, 1, 0, "img", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div")(7, "button", 6);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_7_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275elementStart(8, "mat-icon");
      \u0275\u0275text(9);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(10, "nav", 7);
      \u0275\u0275repeaterCreate(11, Dashboard_For_12_Template, 5, 8, "div", 8, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 9)(14, "header", 10)(15, "div", 11)(16, "div", 12)(17, "button", 13);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_17_listener() {
        return ctx.viewNotifications();
      });
      \u0275\u0275element(18, "img", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "button", 15);
      \u0275\u0275listener("click", function Dashboard_Template_button_click_19_listener() {
        return ctx.viewProfile();
      });
      \u0275\u0275elementStart(20, "div", 16);
      \u0275\u0275text(21);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(22, Dashboard_div_22_Template, 3, 0, "div", 17);
      \u0275\u0275element(23, "router-outlet");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(11, _c0, ctx.isSidebarCollapsed));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(13, _c1, ctx.isSidebarCollapsed));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isSidebarCollapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSidebarCollapsed);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(15, _c0, ctx.isSidebarCollapsed));
      \u0275\u0275attribute("aria-label", ctx.isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isSidebarCollapsed ? "chevron_right" : "chevron_left");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.menuItems);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(17, _c2, ctx.isSidebarCollapsed));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(19, _c2, ctx.isSidebarCollapsed));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", ctx.getInitials(ctx.currentUser), " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showProfileDropdown);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    NgIf,
    FormsModule,
    MatIconModule,
    MatIcon,
    RouterOutlet
  ], styles: ['\n\n.dashboard-container[_ngcontent-%COMP%] {\n  font-family: "Inter", sans-serif;\n}\n.metric-card[_ngcontent-%COMP%] {\n  transition: transform 0.2s ease-in-out;\n}\n.metric-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.sidebar-item[_ngcontent-%COMP%] {\n  transition: all 0.2s ease-in-out;\n}\n.sidebar-item[_ngcontent-%COMP%]:hover {\n  transform: translateX(4px);\n}\n#logo[_ngcontent-%COMP%] {\n  width: 70%;\n  height: 5vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.avatar-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  background-color: #e5e7eb;\n  border: 2px solid #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.profile-dropdown-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 56px;\n  right: 32px;\n  background: #fff;\n  border-radius: 8px;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);\n  min-width: 120px;\n  z-index: 100;\n  padding: 8px 0;\n  display: flex;\n  flex-direction: column;\n}\n.dropdown-item[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  background: none;\n  border: none;\n  text-align: left;\n  width: 100%;\n  font-size: 1rem;\n  color: #b40606;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.dropdown-item[_ngcontent-%COMP%]:hover {\n  background: #f5f5f5;\n}\n.sidebar-toggle-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 23%;\n  z-index: 200;\n  background: transparent;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: left 0.3s;\n  position: relative;\n}\n.w-64.collapsed[_ngcontent-%COMP%]    ~ .sidebar-toggle-btn[_ngcontent-%COMP%], \n.sidebar-toggle-btn.collapsed[_ngcontent-%COMP%] {\n  left: 3%;\n}\n.sidebar-toggle-btn.collapsed[_ngcontent-%COMP%] {\n  left: 3%;\n}\n[_nghost-%COMP%]     .sidebar-toggle-btn.collapsed {\n  left: 3%;\n}\n.companySideBanner[_ngcontent-%COMP%] {\n  margin-left: 20%;\n}\n.w-64[_ngcontent-%COMP%] {\n  width: 256px;\n  transition: width 0.3s;\n}\n.w-64.collapsed[_ngcontent-%COMP%] {\n  width: 90px !important;\n}\n.w-64.collapsed[_ngcontent-%COMP%]   .font-medium[_ngcontent-%COMP%] {\n  display: none;\n}\n.w-64.collapsed[_ngcontent-%COMP%]   .menu-icon[_ngcontent-%COMP%] {\n  margin-right: 0 !important;\n  display: flex;\n  justify-content: center;\n}\n.flex-1.expanded[_ngcontent-%COMP%], \nheader.expanded[_ngcontent-%COMP%] {\n  transition: margin-left 0.3s, width 0.3s;\n}\n.w-64.collapsed[_ngcontent-%COMP%]   .p-6[_ngcontent-%COMP%] {\n  padding-left: 0.5rem !important;\n  padding-right: 0.5rem !important;\n}\n.sidebar-logo[_ngcontent-%COMP%] {\n  transition:\n    width 0.3s,\n    height 0.3s,\n    opacity 0.3s;\n}\n.menu-text[_ngcontent-%COMP%] {\n  transition:\n    opacity 0.3s,\n    width 0.3s,\n    margin 0.3s;\n  white-space: nowrap;\n  display: inline-block;\n  overflow: hidden;\n}\n.w-64.collapsed[_ngcontent-%COMP%]   .menu-text[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  margin: 0;\n}\n.menu-icon[_ngcontent-%COMP%] {\n  transition:\n    width 0.3s,\n    height 0.3s,\n    margin 0.3s;\n}\n@media (min-width: 500px) and (max-width: 719.98px) {\n  .sideNav[_ngcontent-%COMP%] {\n    width: 36% !important;\n  }\n  .menu-text[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  .sideNavel-item[_ngcontent-%COMP%] {\n    padding-left: 7%;\n    padding-right: 1%;\n  }\n  .collapsed[_ngcontent-%COMP%]   .sideNavel-item[_ngcontent-%COMP%] {\n    padding-left: 30%;\n    padding-right: 1%;\n  }\n}\n/*# sourceMappingURL=dashboard.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Dashboard, [{
    type: Component,
    args: [{ selector: "app-dashboard", imports: [
      CommonModule,
      FormsModule,
      MatIconModule,
      RouterOutlet
    ], standalone: true, template: `<div class="flex h-screen bg-[var(--BACKGROUND_COLOR)]">\r
\r
  <div class="sideNav w-64 bg-[var(--THEME_COLOR_WHITE)] shadow-lg border-r border-[var(--BACKGROUND_COLOR)]" [ngClass]="{'collapsed': isSidebarCollapsed}">\r
    <div class="p-6 border-[var(--BACKGROUND_COLOR)] flex gap-2">\r
        <div class="flex items-center justify-center" [ngClass]="{'companySideBanner': isSidebarCollapsed}">\r
          <img *ngIf="!isSidebarCollapsed" [src]="companyBanner" alt="Acelucid Logo" class="h-10 w-auto sidebar-logo">\r
          <img *ngIf="isSidebarCollapsed" src="assets/AL.svg" alt="AL Logo" class="h-9 p-1 w-auto sidebar-logo">\r
        </div>\r
        <div>\r
        <button mat-icon-button \r
      (click)="toggleSidebar()"\r
        class="sidebar-toggle-btn"\r
        [ngClass]="{ 'collapsed': isSidebarCollapsed }"\r
        [attr.aria-label]="isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"\r
        style="border: 0px;"\r
      >\r
        <mat-icon>{{ isSidebarCollapsed ? 'chevron_right' : 'chevron_left' }}</mat-icon>\r
      </button>\r
      </div>\r
    </div>\r
\r
    <nav style="margin-top: 25%;">\r
      @for (item of menuItems; track item.name) {\r
        <div (click)="selectMenuItem(item)"\r
          class="relative flex items-center px-6 py-3 cursor-pointer transition-colors gap-1 sideNavel-item"\r
          [ngClass]="{\r
            'bg-[#ffe6e6] text-[var(--THEME_COLOR_RED)]': item.active,\r
            'text-[var(--TEXT_COLOR_GRAY)] hover:bg-[var(--HOVER_COLOR)]': !item.active\r
          }">\r
\r
          <div *ngIf="item.active"\r
          class="absolute left-0 top-0 h-full w-1 bg-[var(--THEME_COLOR_RED)] rounded-r-3xl"></div>\r
\r
            <img \r
              [src]="'assets/images/adminDashboardIcons/' + item.icon + (item.active ? 'Active' : '') + '.svg'"\r
              [alt]="item.name"\r
              class="menu-icon mr-3 p-1 icons-dashboard"\r
              style="width: 24px; height: 24px;" />\r
\r
            <span class="font-medium menu-text">{{ item.name }}</span>\r
        </div>\r
      }\r
    </nav>\r
  </div>\r
\r
  <div class="flex-1 flex flex-col" [ngClass]="{'expanded': isSidebarCollapsed}">\r
    <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-3" [ngClass]="{'expanded': isSidebarCollapsed}">\r
      <div class="flex justify-end">\r
        <div class="flex items-center space-x-6 pr-6">\r
          <button (click)="viewNotifications()" class="text-gray-400 hover:text-gray-600 ">\r
            <img src="assets/images/topBarNotification.svg" alt="Notifications" class="pr-4 h-[3vh]" />\r
          </button>\r
          <button (click)="viewProfile()" class="w-8 h-8 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors relative" style="background: transparent">\r
            <div class="avatar-placeholder">\r
              {{ getInitials(currentUser) }}\r
            </div>\r
          </button>\r
        </div>\r
      </div>\r
    </header>\r
    <div *ngIf="showProfileDropdown" class="profile-dropdown-menu">\r
      <button (click)="logoutAndCloseDropdown()" class="dropdown-item">Logout</button>\r
    </div>\r
    <router-outlet></router-outlet>\r
  </div>\r
</div>\r
`, styles: ['/* src/components/dashboard/dashboard.css */\n.dashboard-container {\n  font-family: "Inter", sans-serif;\n}\n.metric-card {\n  transition: transform 0.2s ease-in-out;\n}\n.metric-card:hover {\n  transform: translateY(-2px);\n}\n.sidebar-item {\n  transition: all 0.2s ease-in-out;\n}\n.sidebar-item:hover {\n  transform: translateX(4px);\n}\n#logo {\n  width: 70%;\n  height: 5vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.avatar-placeholder {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  background-color: #e5e7eb;\n  border: 2px solid #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.profile-dropdown-menu {\n  position: absolute;\n  top: 56px;\n  right: 32px;\n  background: #fff;\n  border-radius: 8px;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);\n  min-width: 120px;\n  z-index: 100;\n  padding: 8px 0;\n  display: flex;\n  flex-direction: column;\n}\n.dropdown-item {\n  padding: 10px 20px;\n  background: none;\n  border: none;\n  text-align: left;\n  width: 100%;\n  font-size: 1rem;\n  color: #b40606;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.dropdown-item:hover {\n  background: #f5f5f5;\n}\n.sidebar-toggle-btn {\n  position: absolute;\n  top: 23%;\n  z-index: 200;\n  background: transparent;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: left 0.3s;\n  position: relative;\n}\n.w-64.collapsed ~ .sidebar-toggle-btn,\n.sidebar-toggle-btn.collapsed {\n  left: 3%;\n}\n.sidebar-toggle-btn.collapsed {\n  left: 3%;\n}\n:host ::ng-deep .sidebar-toggle-btn.collapsed {\n  left: 3%;\n}\n.companySideBanner {\n  margin-left: 20%;\n}\n.w-64 {\n  width: 256px;\n  transition: width 0.3s;\n}\n.w-64.collapsed {\n  width: 90px !important;\n}\n.w-64.collapsed .font-medium {\n  display: none;\n}\n.w-64.collapsed .menu-icon {\n  margin-right: 0 !important;\n  display: flex;\n  justify-content: center;\n}\n.flex-1.expanded,\nheader.expanded {\n  transition: margin-left 0.3s, width 0.3s;\n}\n.w-64.collapsed .p-6 {\n  padding-left: 0.5rem !important;\n  padding-right: 0.5rem !important;\n}\n.sidebar-logo {\n  transition:\n    width 0.3s,\n    height 0.3s,\n    opacity 0.3s;\n}\n.menu-text {\n  transition:\n    opacity 0.3s,\n    width 0.3s,\n    margin 0.3s;\n  white-space: nowrap;\n  display: inline-block;\n  overflow: hidden;\n}\n.w-64.collapsed .menu-text {\n  opacity: 0;\n  width: 0;\n  margin: 0;\n}\n.menu-icon {\n  transition:\n    width 0.3s,\n    height 0.3s,\n    margin 0.3s;\n}\n@media (min-width: 500px) and (max-width: 719.98px) {\n  .sideNav {\n    width: 36% !important;\n  }\n  .menu-text {\n    font-size: small;\n  }\n  .sideNavel-item {\n    padding-left: 7%;\n    padding-right: 1%;\n  }\n  .collapsed .sideNavel-item {\n    padding-left: 30%;\n    padding-right: 1%;\n  }\n}\n/*# sourceMappingURL=dashboard.css.map */\n'] }]
  }], () => [{ type: ToastrService }, { type: Router }, { type: CookieService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Dashboard, { className: "Dashboard", filePath: "src/components/dashboard/dashboard.ts", lineNumber: 20 });
})();
export {
  Dashboard
};
//# sourceMappingURL=chunk-O3GKIPUM.js.map
