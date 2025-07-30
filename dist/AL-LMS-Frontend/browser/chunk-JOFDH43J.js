import {
  MatDatepickerModule,
  MatInputModule,
  MatNativeDateModule
} from "./chunk-N625XL6U.js";
import {
  MatFormFieldModule
} from "./chunk-QGMV6P27.js";
import {
  FormsModule
} from "./chunk-DNJQ6FIT.js";
import "./chunk-CF2J3KB7.js";
import "./chunk-QCBEDYOW.js";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-DPLDE4LR.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction3,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-DAHV56RU.js";

// src/components/home/home.ts
var _c0 = (a0, a1, a2) => ({ "bg-[var(--THEME_COLOR_RED)] text-white font-bold rounded-full": a0, "text-gray-400": a1, "hover:bg-[#FEECEC]": a2 });
var _forTrack0 = ($index, $item) => $item.title;
var _forTrack1 = ($index, $item) => $item.date;
var _forTrack2 = ($index, $item) => $item.name;
var _forTrack3 = ($index, $item) => $item.email;
function Home_For_17_img_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 57);
  }
}
function Home_For_17_img_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 58);
  }
}
function Home_For_17_img_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 59);
  }
}
function Home_For_17_img_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 60);
  }
}
function Home_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "div", 47);
    \u0275\u0275elementStart(2, "div", 48)(3, "div", 49);
    \u0275\u0275template(4, Home_For_17_img_4_Template, 1, 0, "img", 50)(5, Home_For_17_img_5_Template, 1, 0, "img", 51)(6, Home_For_17_img_6_Template, 1, 0, "img", 52)(7, Home_For_17_img_7_Template, 1, 0, "img", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 54);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 55);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 56);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const metric_r1 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", metric_r1.title === "Total Employees");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", metric_r1.title === "Leave Requests");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", metric_r1.title === "Pending Approvals");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", metric_r1.title === "Approval Rate");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r1.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r1.change);
  }
}
function Home_For_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function Home_For_53_Template_button_click_0_listener() {
      const day_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.selectDate(day_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !day_r3.isCurrentMonth)("ngClass", \u0275\u0275pureFunction3(3, _c0, ctx_r3.selectedDate.toDateString() === day_r3.date.toDateString() && day_r3.isCurrentMonth, !day_r3.isCurrentMonth, day_r3.isCurrentMonth && ctx_r3.selectedDate.toDateString() !== day_r3.date.toDateString()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r3.date.getDate(), " ");
  }
}
function Home_For_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 62);
    \u0275\u0275element(2, "img", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "div", 64);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 65);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r5 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(event_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r5.date);
  }
}
function Home_For_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 66)(2, "div", 67)(3, "span", 68);
    \u0275\u0275text(4, "OM");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "div", 69);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 70);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 71);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const joiner_r6 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(joiner_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(joiner_r6.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(joiner_r6.date);
  }
}
var Home = class _Home {
  // Calendar state
  currentMonth = (/* @__PURE__ */ new Date()).getMonth();
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  selectedDate = /* @__PURE__ */ new Date();
  daysInMonth = [];
  monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  yearRange = Array.from({ length: 31 }, (_, i) => 2e3 + i);
  ngOnInit() {
    this.generateCalendar();
  }
  generateCalendar() {
    this.daysInMonth = [];
    const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1);
    const lastDayOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0);
    const firstDayOfWeek = firstDayOfMonth.getDay();
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(this.currentYear, this.currentMonth, -i);
      this.daysInMonth.push({ date: prevDate, isCurrentMonth: false });
    }
    for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
      this.daysInMonth.push({ date: new Date(this.currentYear, this.currentMonth, i), isCurrentMonth: true });
    }
    const totalCells = Math.ceil(this.daysInMonth.length / 7) * 7;
    const nextMonthStart = new Date(this.currentYear, this.currentMonth + 1, 1);
    for (let i = 0; this.daysInMonth.length < totalCells; i++) {
      const nextDate = new Date(this.currentYear, this.currentMonth + 1, i + 1);
      this.daysInMonth.push({ date: nextDate, isCurrentMonth: false });
    }
  }
  goToPrevMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar();
  }
  goToNextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar();
  }
  selectDate(day) {
    if (day.isCurrentMonth) {
      this.selectedDate = day.date;
    }
  }
  minDate = new Date(2020, 0, 1);
  maxDate = new Date(2030, 11, 31);
  currentDate = /* @__PURE__ */ new Date();
  currentUser = "Admin";
  keyMetrics = [
    { icon: "fa-users", title: "Total Employees", value: "124", change: "+12% from last month", color: "bg-red-50" },
    { icon: "fa-file-text", title: "Leave Requests", value: "82", change: "+5% this week", color: "bg-purple-50" },
    { icon: "fa-clock", title: "Pending Approvals", value: "12", change: "Needs attention", color: "bg-orange-50" },
    { icon: "fa-check-circle", title: "Approval Rate", value: "96%", change: "This month", color: "bg-pink-50" }
  ];
  recentJoiners = [
    { name: "Olivia Martin", email: "xyz@email.com", date: "Jun 10" },
    { name: "Olivia Martin", email: "xyz@email.com", date: "Jun 10" },
    { name: "Olivia Martin", email: "xyz@email.com", date: "Jun 10" },
    { name: "Olivia Martin", email: "xyz@email.com", date: "Jun 10" }
  ];
  leaveTypes = [
    { type: "Casual Leave", days: 12, color: "bg-blue-500" },
    { type: "Sick Leave", days: 5, color: "bg-yellow-500" },
    { type: "Earned Leave", days: 8, color: "bg-green-500" }
  ];
  eventsInJune = [
    { name: "John Doe's Birthday", date: "28 Saturday" },
    { name: "John Doe's Birthday", date: "28 Saturday" }
  ];
  onDateChange(selectedDate) {
    if (selectedDate) {
      this.selectedDate = selectedDate;
    }
  }
  setToday() {
    this.selectedDate = /* @__PURE__ */ new Date();
    this.onDateChange(this.selectedDate);
  }
  setNextWeek() {
    this.selectedDate = new Date((/* @__PURE__ */ new Date()).getTime() + 7 * 24 * 60 * 60 * 1e3);
    this.onDateChange(this.selectedDate);
  }
  setNextMonth() {
    this.selectedDate = new Date((/* @__PURE__ */ new Date()).getFullYear(), (/* @__PURE__ */ new Date()).getMonth() + 1, 1);
    this.onDateChange(this.selectedDate);
  }
  addNewEmployee() {
    console.log("Add new employee clicked");
  }
  static \u0275fac = function Home_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Home)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Home, selectors: [["app-home"]], decls: 100, vars: 2, consts: [[1, "flex-1", "px-10", "py-2", "overflow-auto"], [1, "flex", "justify-between", "items-center", 2, "margin-bottom", "1%"], [1, "text-3xl", "font-semibold", "mb-1", 2, "color", "#ff1916 !important"], [1, "text-[var(--PARA_TEXT_COLOR)]"], [1, "bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)]", "hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)]", "text-[var(--ACTION_BUTTON_TEXT_COLOR)]", "px-4", "py-2", "flex", "items-center", "transition-colors", "addEmp", 2, "border-radius", "7px", "margin-bottom", "2%", 3, "click"], [1, "fas", "fa-plus", "mr-2", "addIcon"], [1, "mainContent", "overflow-y-auto", 2, "max-height", "70vh", "scrollbar-width", "none", "-ms-overflow-style", "none", "padding-bottom", "2%"], [2, "margin-bottom", "2%"], [1, "text-gray-900", "flex", "items-center", 2, "margin-bottom", "3%", "font-size", "larger", "font-weight", "500"], ["src", "assets/images/trending_up.svg", "alt", "Key Metrics", 1, "pr-2", "w-10", "h-7", "inline-block", "align-middle"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-4", "grid-cols-3-1366", "grid-cols-2-1366", "gap-8"], [1, "relative", "bg-red-50", "rounded-2xl", "min-h-[140px]", "flex", "flex-col", "justify-between", "px-7", "py-6", 2, "background-color", "#FEECEC", "margin-bottom", "5%", "box-shadow", "3px 0.4rem 0.2rem 0px rgba(0, 0, 0, 0.075) !important"], [1, "mb-8"], [1, "text-lg", "font-semibold", "text-gray-900", "flex", "items-center", 2, "margin-bottom", "2%", "font-size", "larger", "font-weight", "500"], ["src", "assets/images/calendar_today.svg", "alt", "Overview", 1, "pr-2", "w-10", "h-7", "inline-block", "align-middle"], [1, "grid", "grid-cols-1", "lg:grid-cols-3", "Overview-grid-cols", "gap-6"], [1, "bg-white", "rounded-xl", "border", "p-4", "w-full"], [1, "font-bold", "text-2xl", "text-gray-900", "w-full", "mb-0"], [1, "text-base", "text-[#7B6F98]", "mb-4", "w-full"], [1, "w-full", "flex", "flex-col", "items-center"], [1, "flex", "items-center", "justify-between", "w-full", "mb-2"], [1, "text-2xl", "text-gray-400", "hover:text-gray-600", "px-2", 3, "click"], [1, "font-bold", "text-lg", "text-gray-900"], [1, "grid", "grid-cols-7", "text-center", "text-xs", "text-[#7B6F98]", "font-semibold", "mb-1", "w-full"], [1, "grid", "grid-cols-7", "text-center", "text-base", "text-gray-900", "gap-y-1", "w-full", "mb-4"], [1, "w-8", "h-8", "flex", "items-center", "justify-center", "mx-auto", "mb-1", "transition-colors", 3, "disabled", "ngClass"], [1, "w-full", "my-2", "border-t", "border-gray-200"], [1, "w-full", "mt-2"], [1, "font-bold", "text-lg", "text-gray-900", "mb-4"], [1, "flex", "items-center", "mb-4", "gap-3"], [1, "bg-white", "rounded-lg", "border", "p-6", "w-full", "h-[45vh]", "RecentJoiners"], [1, "font-semibold", "text-gray-900", "text-lg", 2, "margin-bottom", "-1% !important"], [1, "text-base", "text-gray-500", 2, "margin-bottom", "5%"], [1, ""], [1, "flex", "items-center", "justify-between"], [1, "bg-white", "rounded-2xl", "border", "p-6", "flex", "flex-col", "justify-between", "w-full", "h-[45vh]"], [1, "text-base", "text-[var(--PARA_TEXT_COLOR)]", 2, "margin-bottom", "4%"], [1, "flex", "flex-col", "flex-1"], [1, "flex", "items-center", "justify-between", "mb-1"], [1, "font-semibold", "text-gray-900"], [1, "text-gray-400", "font-semibold", 2, "font-weight", "400"], [1, "w-full", "h-2", "bg-gray-200", "rounded-full", 2, "margin-bottom", "4%"], [1, "h-2", "bg-blue-500", "rounded-full", 2, "width", "48%"], [1, "h-2", "bg-yellow-400", "rounded-full", 2, "width", "20%"], [1, "h-2", "bg-green-500", "rounded-full", 2, "width", "32%"], [1, "flex", "justify-end", "mt-4"], [1, "font-bold"], [1, "absolute", "top-0", "right-0", "w-12", "h-12", "bg-[#FCD9D9]", "rounded-bl-[80%]"], [1, "flex", "items-center", "justify-between", "mb-2"], [1, "bg-[#FFD1D1]", "rounded-lg", "p-2", "flex", "items-center", "justify-center"], ["src", "assets/images/totalEmp.svg", "alt", "Total Employees", "class", "w-7 h-7", 4, "ngIf"], ["src", "assets/images/leaveReq.svg", "alt", "Leave Requests", "class", "w-7 h-7", 4, "ngIf"], ["src", "assets/images/pending.svg", "alt", "Pending Approvals", "class", "w-7 h-7", 4, "ngIf"], ["src", "assets/images/approved.svg", "alt", "Approval Rate", "class", "w-7 h-7", 4, "ngIf"], [1, "text-2xl", "font-bold", "text-[#EF4444]", 2, "padding-right", "10%"], [1, "text-base", "font-semibold", "text-[#A96161]", "mb-0.5"], [1, "text-sm", "text-[var(--THEME_COLOR_RED)]", "font-medium"], ["src", "assets/images/totalEmp.svg", "alt", "Total Employees", 1, "w-7", "h-7"], ["src", "assets/images/leaveReq.svg", "alt", "Leave Requests", 1, "w-7", "h-7"], ["src", "assets/images/pending.svg", "alt", "Pending Approvals", 1, "w-7", "h-7"], ["src", "assets/images/approved.svg", "alt", "Approval Rate", 1, "w-7", "h-7"], [1, "w-8", "h-8", "flex", "items-center", "justify-center", "mx-auto", "mb-1", "transition-colors", 3, "click", "disabled", "ngClass"], [1, "bg-[#FFE6E6]", "rounded-lg", "p-2", "flex", "items-center", "justify-center", "mr-3"], ["src", "assets/images/gifts.svg", "alt", "Gift", 1, "w-6", "h-6"], [1, "font-bold", "text-black", "leading-tight"], [1, "text-sm", "text-[#7B6F98]"], [1, "flex", "items-center", "w-[50%]", "gap-2", "pb-4"], [1, "w-8", "h-8", "bg-gray-300", "rounded-full", "mr-3", "flex", "items-center", "justify-center"], [1, "text-xs", "font-medium", "text-gray-600"], [1, "text-sm", "font-medium", "text-gray-900"], [1, "text-xs", "text-gray-500"], [1, "text-xs", "text-gray-500", 2, "padding-bottom", "5%"]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Here's what's happening with your team today.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 4);
      \u0275\u0275listener("click", function Home_Template_button_click_7_listener() {
        return ctx.addNewEmployee();
      });
      \u0275\u0275element(8, "i", 5);
      \u0275\u0275text(9, " Add New Employee ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "p", 8);
      \u0275\u0275element(13, "img", 9);
      \u0275\u0275text(14, " Key Metrics ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 10);
      \u0275\u0275repeaterCreate(16, Home_For_17_Template, 14, 7, "div", 11, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 12)(19, "p", 13);
      \u0275\u0275element(20, "img", 14);
      \u0275\u0275text(21, " Overview Panels ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "div", 15)(23, "div", 16)(24, "h4", 17);
      \u0275\u0275text(25, "Events Calendar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "p", 18);
      \u0275\u0275text(27, "Birthdays & holidays at a glance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 19)(29, "div", 20)(30, "button", 21);
      \u0275\u0275listener("click", function Home_Template_button_click_30_listener() {
        return ctx.goToPrevMonth();
      });
      \u0275\u0275text(31, "<");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "span", 22);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "button", 21);
      \u0275\u0275listener("click", function Home_Template_button_click_34_listener() {
        return ctx.goToNextMonth();
      });
      \u0275\u0275text(35, ">");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 23)(37, "div");
      \u0275\u0275text(38, "S");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "div");
      \u0275\u0275text(40, "M");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "div");
      \u0275\u0275text(42, "T");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "div");
      \u0275\u0275text(44, "W");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "div");
      \u0275\u0275text(46, "T");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "div");
      \u0275\u0275text(48, "F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "div");
      \u0275\u0275text(50, "S");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "div", 24);
      \u0275\u0275repeaterCreate(52, Home_For_53_Template, 2, 7, "button", 25, _forTrack1);
      \u0275\u0275elementEnd();
      \u0275\u0275element(54, "hr", 26);
      \u0275\u0275elementStart(55, "div", 27)(56, "div", 28);
      \u0275\u0275text(57, "Events in June");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(58, Home_For_59_Template, 8, 2, "div", 29, _forTrack2);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(60, "div", 30)(61, "h4", 31);
      \u0275\u0275text(62, "Recent Joiners");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "p", 32);
      \u0275\u0275text(64, "New employees who joined recently");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "div", 33);
      \u0275\u0275repeaterCreate(66, Home_For_67_Template, 12, 3, "div", 34, _forTrack3);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "div", 35)(69, "h4", 31);
      \u0275\u0275text(70, "Monthly Leave Summary");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "p", 36);
      \u0275\u0275text(72, "Overview for this month");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "div", 37)(74, "div", 38)(75, "span", 39);
      \u0275\u0275text(76, "Casual Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "span", 40);
      \u0275\u0275text(78, "12 days");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(79, "div", 41);
      \u0275\u0275element(80, "div", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "div", 38)(82, "span", 39);
      \u0275\u0275text(83, "Sick Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "span", 40);
      \u0275\u0275text(85, "5 days");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(86, "div", 41);
      \u0275\u0275element(87, "div", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "div", 38)(89, "span", 39);
      \u0275\u0275text(90, "Earned Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(91, "span", 40);
      \u0275\u0275text(92, "8 days");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(93, "div", 41);
      \u0275\u0275element(94, "div", 44);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "div", 45)(96, "span", 39);
      \u0275\u0275text(97, "Total Leave Days: ");
      \u0275\u0275elementStart(98, "span", 46);
      \u0275\u0275text(99, "25");
      \u0275\u0275elementEnd()()()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("Welcome back, ", ctx.currentUser);
      \u0275\u0275advance(12);
      \u0275\u0275repeater(ctx.keyMetrics);
      \u0275\u0275advance(17);
      \u0275\u0275textInterpolate(ctx.monthNames[ctx.currentMonth]);
      \u0275\u0275advance(19);
      \u0275\u0275repeater(ctx.daysInMonth);
      \u0275\u0275advance(6);
      \u0275\u0275repeater(ctx.eventsInJune);
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.recentJoiners);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    NgIf,
    FormsModule,
    MatDatepickerModule,
    MatInputModule,
    MatFormFieldModule,
    MatNativeDateModule
  ], styles: ["\n\n.mainContent[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.mainContent[_ngcontent-%COMP%] {\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n@media screen and (max-width: 1024px) {\n  .grid-cols-3-1366[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;\n  }\n  .Overview-grid-cols[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n  }\n  .RecentJoiners[_ngcontent-%COMP%] {\n    height: 47vh !important;\n  }\n}\n@media (min-width: 720px) and (max-width: 870px) {\n  .grid-cols-2-1366[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n  }\n  .Overview-grid-cols[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(1, minmax(0, 1fr)) !important;\n  }\n  .RecentJoiners[_ngcontent-%COMP%] {\n    height: 47vh !important;\n  }\n  .addEmp[_ngcontent-%COMP%] {\n    font-size: xx-small !important;\n  }\n  h2[_ngcontent-%COMP%] {\n    font-size: x-large;\n  }\n  p[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n}\n@media (min-width: 500px) and (max-width: 719.98px) {\n  .grid-cols-1[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(1, minmax(0, 1fr)) !important;\n  }\n  .RecentJoiners[_ngcontent-%COMP%] {\n    height: 47vh !important;\n  }\n  .addEmp[_ngcontent-%COMP%] {\n    font-size: xx-small !important;\n  }\n  .addIcon[_ngcontent-%COMP%] {\n    margin-left: -20%;\n    padding: 10%;\n  }\n  h2[_ngcontent-%COMP%] {\n    font-size: x-large;\n  }\n  p[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n}\n/*# sourceMappingURL=home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Home, [{
    type: Component,
    args: [{ selector: "app-home", imports: [
      CommonModule,
      FormsModule,
      MatDatepickerModule,
      MatInputModule,
      MatFormFieldModule,
      MatNativeDateModule
    ], template: `<main class="flex-1 px-10 py-2 overflow-auto "> \r
      <div class="flex justify-between items-center" style="margin-bottom: 1%;">\r
        <div>\r
          <h2 class="text-3xl font-semibold mb-1" style="color: #ff1916 !important;">Welcome back, {{ currentUser }}</h2>\r
          <p class="text-[var(--PARA_TEXT_COLOR)]">Here's what's happening with your team today.</p>\r
        </div>\r
        <button (click)="addNewEmployee()" \r
                class="bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)] hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)] \r
                text-[var(--ACTION_BUTTON_TEXT_COLOR)] px-4 py-2 flex items-center transition-colors addEmp"\r
                style="border-radius:7px ; margin-bottom: 2%;" \r
                >\r
          <i class="fas fa-plus mr-2 addIcon"></i>\r
          Add New Employee\r
        </button>\r
      </div>\r
      <div class="mainContent overflow-y-auto" style="max-height: 70vh; scrollbar-width: none; -ms-overflow-style: none; padding-bottom: 2%;">\r
        <div style="margin-bottom: 2%;">\r
          <p class="text-gray-900 flex items-center" style="margin-bottom: 3%; font-size: larger; font-weight: 500;">\r
              <img src="assets/images/trending_up.svg" alt="Key Metrics" class="pr-2 w-10 h-7 inline-block align-middle" />\r
              Key Metrics\r
           </p>\r
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-cols-3-1366 grid-cols-2-1366 gap-8">\r
            @for (metric of keyMetrics; track metric.title) {\r
              <div class="relative bg-red-50 rounded-2xl min-h-[140px] flex flex-col justify-between px-7 py-6" style="background-color: #FEECEC; margin-bottom: 5%; box-shadow: 3px 0.4rem 0.2rem 0px rgba(0, 0, 0, 0.075) !important;;">\r
                <div class="absolute top-0 right-0 w-12 h-12 bg-[#FCD9D9] rounded-bl-[80%]"></div>\r
                <div class="flex items-center justify-between mb-2">\r
                  <div class="bg-[#FFD1D1] rounded-lg p-2 flex items-center justify-center">\r
                    <img *ngIf="metric.title === 'Total Employees'" src="assets/images/totalEmp.svg" alt="Total Employees" class="w-7 h-7" />\r
                    <img *ngIf="metric.title === 'Leave Requests'" src="assets/images/leaveReq.svg" alt="Leave Requests" class="w-7 h-7" />\r
                    <img *ngIf="metric.title === 'Pending Approvals'" src="assets/images/pending.svg" alt="Pending Approvals" class="w-7 h-7" />\r
                    <img *ngIf="metric.title === 'Approval Rate'" src="assets/images/approved.svg" alt="Approval Rate" class="w-7 h-7" />\r
                  </div>\r
                  <div class="text-2xl font-bold text-[#EF4444]" style="padding-right: 10%;">{{ metric.value }}</div>\r
                </div>\r
                <div class="text-base font-semibold text-[#A96161] mb-0.5">{{ metric.title }}</div>\r
                <div class="text-sm text-[var(--THEME_COLOR_RED)] font-medium">{{ metric.change }}</div>\r
              </div>\r
            }\r
          </div>\r
        </div>\r
        <div class="mb-8">\r
          <p class="text-lg font-semibold text-gray-900 flex items-center" style="margin-bottom: 2%; font-size: larger; font-weight: 500;">\r
            <img src="assets/images/calendar_today.svg" alt="Overview" class="pr-2 w-10 h-7 inline-block align-middle" />\r
            Overview Panels\r
          </p>\r
          <div class="grid grid-cols-1 lg:grid-cols-3 Overview-grid-cols gap-6">\r
\r
            <div class="bg-white rounded-xl border p-4 w-full">\r
              <h4 class="font-bold text-2xl text-gray-900  w-full mb-0">Events Calendar</h4>\r
              <p class="text-base text-[#7B6F98] mb-4 w-full" >Birthdays & holidays at a glance</p>\r
              <div class="w-full flex flex-col items-center">\r
                <div class="flex items-center justify-between w-full mb-2">\r
                  <button (click)="goToPrevMonth()" class="text-2xl text-gray-400 hover:text-gray-600 px-2">&#60;</button>\r
                  <span class="font-bold text-lg text-gray-900">{{ monthNames[currentMonth] }}</span>\r
                  <button (click)="goToNextMonth()" class="text-2xl text-gray-400 hover:text-gray-600 px-2">&#62;</button>\r
                </div>\r
                <div class="grid grid-cols-7 text-center text-xs text-[#7B6F98] font-semibold mb-1 w-full">\r
                  <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>\r
                </div>\r
                <div class="grid grid-cols-7 text-center text-base text-gray-900 gap-y-1 w-full mb-4">\r
                  @for (day of daysInMonth; track day.date) {\r
                    <button (click)="selectDate(day)"\r
                      [disabled]="!day.isCurrentMonth"\r
                      [ngClass]="{\r
                        'bg-[var(--THEME_COLOR_RED)] text-white font-bold rounded-full': selectedDate.toDateString() === day.date.toDateString() && day.isCurrentMonth,\r
                        'text-gray-400': !day.isCurrentMonth,\r
                        'hover:bg-[#FEECEC]': day.isCurrentMonth && selectedDate.toDateString() !== day.date.toDateString()\r
                      }"\r
                      class="w-8 h-8 flex items-center justify-center mx-auto mb-1 transition-colors">\r
                      {{ day.date.getDate() }}\r
                    </button>\r
                  }\r
                </div>\r
                <hr class="w-full my-2 border-t border-gray-200" />\r
                <div class="w-full mt-2">\r
                  <div class="font-bold text-lg text-gray-900 mb-4">Events in June</div>\r
                  @for (event of eventsInJune; track event.name) {\r
                    <div class="flex items-center mb-4 gap-3">\r
                      <div class="bg-[#FFE6E6] rounded-lg p-2 flex items-center justify-center mr-3">\r
                        <img src="assets/images/gifts.svg" alt="Gift" class="w-6 h-6" />\r
                      </div>\r
                      <div>\r
                        <div class="font-bold text-black leading-tight">{{ event.name }}</div>\r
                        <div class="text-sm text-[#7B6F98]">{{ event.date }}</div>\r
                      </div>\r
                    </div>\r
                  }\r
                </div>\r
              </div>\r
            </div>\r
  \r
            <div class="bg-white rounded-lg border p-6 w-full h-[45vh] RecentJoiners">\r
              <h4 class="font-semibold text-gray-900 text-lg" style="margin-bottom: -1% !important;">Recent Joiners</h4>\r
              <p class="text-base text-gray-500 " style="margin-bottom: 5%;">New employees who joined recently</p>\r
              \r
              <div class="">\r
                @for (joiner of recentJoiners; track joiner.email) {\r
                  <div class="flex items-center justify-between">\r
                    <div class="flex items-center w-[50%] gap-2 pb-4">\r
                      <div class="w-8 h-8 bg-gray-300 rounded-full mr-3 flex items-center justify-center">\r
                        <span class="text-xs font-medium text-gray-600">OM</span>\r
                      </div>\r
                      <div>\r
                        <div class="text-sm font-medium text-gray-900">{{ joiner.name }}</div>\r
                        <div class="text-xs text-gray-500">{{ joiner.email }}</div>\r
                      </div>\r
                    </div>\r
                    <div class="text-xs text-gray-500" style="padding-bottom: 5%;">{{ joiner.date }}</div>\r
                  </div>\r
                }\r
              </div>\r
            </div>\r
    \r
            <div class="bg-white rounded-2xl border p-6 flex flex-col justify-between w-full h-[45vh]">\r
              <h4 class="font-semibold text-gray-900 text-lg" style="margin-bottom: -1% !important;">Monthly Leave Summary</h4>\r
              <p class="text-base text-[var(--PARA_TEXT_COLOR)]" style="margin-bottom: 4%;">Overview for this month</p>\r
              <div class="flex flex-col flex-1">\r
                <div class="flex items-center justify-between mb-1">\r
                  <span class="font-semibold text-gray-900">Casual Leave</span>\r
                  <span class="text-gray-400 font-semibold" style="font-weight: 400;">12 days</span>\r
                </div>\r
                <div class="w-full h-2 bg-gray-200 rounded-full" style="margin-bottom: 4%;">\r
                  <div class="h-2 bg-blue-500 rounded-full" style="width: 48%"></div>\r
                </div>\r
                <div class="flex items-center justify-between mb-1">\r
                  <span class="font-semibold text-gray-900">Sick Leave</span>\r
                  <span class="text-gray-400 font-semibold" style="font-weight: 400;">5 days</span>\r
                </div>\r
                <div class="w-full h-2 bg-gray-200 rounded-full" style="margin-bottom: 4%;">\r
                  <div class="h-2 bg-yellow-400 rounded-full" style="width: 20%"></div>\r
                </div>\r
                <div class="flex items-center justify-between mb-1">\r
                  <span class="font-semibold text-gray-900">Earned Leave</span>\r
                  <span class="text-gray-400 font-semibold" style="font-weight: 400;">8 days</span>\r
                </div>\r
                <div class="w-full h-2 bg-gray-200 rounded-full" style="margin-bottom: 4%;">\r
                  <div class="h-2 bg-green-500 rounded-full" style="width: 32%"></div>\r
                </div>\r
              </div>\r
              <div class="flex justify-end mt-4">\r
                <span class="font-semibold text-gray-900">Total Leave Days: <span class="font-bold">25</span></span>\r
              </div>\r
            </div>\r
\r
          </div>\r
        </div>\r
      </div> \r
  </main>`, styles: ["/* src/components/home/home.css */\n.mainContent::-webkit-scrollbar {\n  display: none;\n}\n.mainContent {\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n}\n@media screen and (max-width: 1024px) {\n  .grid-cols-3-1366 {\n    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;\n  }\n  .Overview-grid-cols {\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n  }\n  .RecentJoiners {\n    height: 47vh !important;\n  }\n}\n@media (min-width: 720px) and (max-width: 870px) {\n  .grid-cols-2-1366 {\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n  }\n  .Overview-grid-cols {\n    grid-template-columns: repeat(1, minmax(0, 1fr)) !important;\n  }\n  .RecentJoiners {\n    height: 47vh !important;\n  }\n  .addEmp {\n    font-size: xx-small !important;\n  }\n  h2 {\n    font-size: x-large;\n  }\n  p {\n    font-size: small;\n  }\n}\n@media (min-width: 500px) and (max-width: 719.98px) {\n  .grid-cols-1 {\n    grid-template-columns: repeat(1, minmax(0, 1fr)) !important;\n  }\n  .RecentJoiners {\n    height: 47vh !important;\n  }\n  .addEmp {\n    font-size: xx-small !important;\n  }\n  .addIcon {\n    margin-left: -20%;\n    padding: 10%;\n  }\n  h2 {\n    font-size: x-large;\n  }\n  p {\n    font-size: small;\n  }\n}\n/*# sourceMappingURL=home.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Home, { className: "Home", filePath: "src/components/home/home.ts", lineNumber: 21 });
})();
export {
  Home
};
//# sourceMappingURL=chunk-JOFDH43J.js.map
