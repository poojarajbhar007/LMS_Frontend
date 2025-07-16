import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle,
  MatFormField,
  MatFormFieldModule,
  MatInput,
  MatInputModule,
  MatNativeDateModule,
  MatSuffix
} from "./chunk-7AZ2PFV7.js";
import {
  CommonModule,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-CI7BXLH4.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-IMQZYDDY.js";

// src/components/home/home.ts
var _forTrack0 = ($index, $item) => $item.title;
var _forTrack1 = ($index, $item) => $item.name;
var _forTrack2 = ($index, $item) => $item.email;
function Home_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 47);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 48);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 49);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 50);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const metric_r2 = ctx.$implicit;
    \u0275\u0275classMap(metric_r2.color);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("fas " + metric_r2.icon + " text-red-500 text-lg p-2");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r2.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r2.change);
  }
}
function Home_For_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "i", 51);
    \u0275\u0275elementStart(2, "div")(3, "div", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 50);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r3 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(event_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r3.date);
  }
}
function Home_For_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 53)(2, "div", 54)(3, "span", 55);
    \u0275\u0275text(4, "OM");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "div", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 50);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 50);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const joiner_r4 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(joiner_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(joiner_r4.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(joiner_r4.date);
  }
}
var Home = class _Home {
  selectedDate = /* @__PURE__ */ new Date();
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Home, selectors: [["app-home"]], decls: 88, vars: 6, consts: [["picker", ""], [1, "flex-1", "p-6", "overflow-auto"], [1, "flex", "justify-between", "items-center", 2, "margin-bottom", "1%"], [1, "text-3xl", "font-semibold", "text-[var(--THEME_COLOR_RED)]", "mb-1"], [1, "text-[var(--PARA_TEXT_COLOR)]"], [1, "bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)]", "hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)]", "text-[var(--ACTION_BUTTON_TEXT_COLOR)]", "px-4", "py-2", "rounded-lg", "flex", "items-center", "transition-colors", 3, "click"], [1, "fas", "fa-plus", "mr-2"], [2, "margin-bottom", "1%"], [1, "text-lg", "font-semibold", "text-gray-900", "flex", "items-center", 2, "margin-bottom", "0.7%"], [1, "fas", "fa-chart-line", "text-red-500", "pr-2"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-4", "gap-6"], [1, "p-5", "rounded-lg", "border", 3, "class"], [1, "mb-8"], [1, "fas", "fa-th-large", "text-red-500", "pr-2"], [1, "grid", "grid-cols-1", "lg:grid-cols-3", "gap-6", "h-[45vh]"], [1, "bg-white", "rounded-xl", "border", "p-5", "shadow-md"], [1, "font-semibold", "text-gray-900", "mb-2", "text-lg"], [1, "text-sm", "text-gray-500", "mb-4"], [2, "margin-top", "2%"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "placeholder", "Choose a date", 3, "ngModelChange", "dateChange", "matDatepicker", "ngModel", "min", "max"], ["matIconSuffix", "", 3, "for"], [1, "mb-4"], [1, "text-sm", "font-medium", "text-gray-900", "mb-2"], [1, "flex", "flex-wrap", "gap-2"], [1, "px-3", "py-1", "text-xs", "bg-blue-100", "text-blue-700", "rounded", "hover:bg-blue-200", "transition-colors", 3, "click"], [1, "px-3", "py-1", "text-xs", "bg-green-100", "text-green-700", "rounded", "hover:bg-green-200", "transition-colors", 3, "click"], [1, "px-3", "py-1", "text-xs", "bg-purple-100", "text-purple-700", "rounded", "hover:bg-purple-200", "transition-colors", 3, "click"], [1, "text-sm", "font-medium", "text-gray-900", "mb-2", 2, "margin-top", "2%"], [1, "flex", "items-center", "mb-2", "gap-2"], [1, "bg-white", "rounded-lg", "border", "p-6"], [1, "text-sm", "text-gray-500", "pb-2"], [1, "space-y-3"], [1, "flex", "items-center", "justify-between"], [1, "bg-white", "rounded-2xl", "border", "p-6", "shadow-md", "flex", "flex-col", "justify-between", "h-full"], [1, "text-base", "text-[var(--PARA_TEXT_COLOR)]", 2, "margin-bottom", "2%"], [1, "flex", "flex-col", "flex-1"], [1, "flex", "items-center", "justify-between", "mb-1"], [1, "font-semibold", "text-gray-900"], [1, "text-gray-400", "font-semibold"], [1, "w-full", "h-2", "bg-gray-200", "rounded-full", 2, "margin-bottom", "2%"], [1, "h-2", "bg-blue-500", "rounded-full", 2, "width", "48%"], [1, "h-2", "bg-yellow-400", "rounded-full", 2, "width", "20%"], [1, "h-2", "bg-green-500", "rounded-full", 2, "width", "32%"], [1, "flex", "justify-end", "mt-4"], [1, "font-bold"], [1, "p-5", "rounded-lg", "border"], [1, "flex", "items-center", "mb-3"], [1, "text-2xl", "font-bold", "text-gray-900", "mb-1"], [1, "text-sm", "font-medium", "text-gray-700", "mb-1"], [1, "text-xs", "text-gray-500"], [1, "fas", "fa-gift", "text-red-500", "mr-2"], [1, "text-sm", "font-medium", "text-gray-900"], [1, "flex", "items-center", "w-[50%]", "gap-2", "pb-1"], [1, "w-8", "h-8", "bg-gray-300", "rounded-full", "mr-3", "flex", "items-center", "justify-center"], [1, "text-xs", "font-medium", "text-gray-600"]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "main", 1)(1, "div", 2)(2, "div")(3, "h2", 3);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 4);
      \u0275\u0275text(6, "Here's what's happening with your team today.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 5);
      \u0275\u0275listener("click", function Home_Template_button_click_7_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.addNewEmployee());
      });
      \u0275\u0275element(8, "i", 6);
      \u0275\u0275text(9, " Add New Employee ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 7)(11, "h3", 8);
      \u0275\u0275element(12, "i", 9);
      \u0275\u0275text(13, " Key Metrics ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 10);
      \u0275\u0275repeaterCreate(15, Home_For_16_Template, 9, 7, "div", 11, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 12)(18, "h3", 8);
      \u0275\u0275element(19, "i", 13);
      \u0275\u0275text(20, " Overview Panels ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 14)(22, "div", 15)(23, "h4", 16);
      \u0275\u0275text(24, "Events");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p", 17);
      \u0275\u0275text(26, "Birthdays & holiday at glance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "div", 18)(28, "mat-form-field", 19)(29, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function Home_Template_input_ngModelChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selectedDate, $event) || (ctx.selectedDate = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("dateChange", function Home_Template_input_dateChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onDateChange($event.value));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(30, "mat-datepicker-toggle", 21)(31, "mat-datepicker", null, 0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "div", 22)(34, "h5", 23);
      \u0275\u0275text(35, "Quick Actions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "div", 24)(37, "button", 25);
      \u0275\u0275listener("click", function Home_Template_button_click_37_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setToday());
      });
      \u0275\u0275text(38, " Today ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "button", 26);
      \u0275\u0275listener("click", function Home_Template_button_click_39_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setNextWeek());
      });
      \u0275\u0275text(40, " Next Week ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "button", 27);
      \u0275\u0275listener("click", function Home_Template_button_click_41_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setNextMonth());
      });
      \u0275\u0275text(42, " Next Month ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(43, "div")(44, "h5", 28);
      \u0275\u0275text(45, "Upcoming Events");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(46, Home_For_47_Template, 7, 2, "div", 29, _forTrack1);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 30)(49, "h4", 16);
      \u0275\u0275text(50, "Recent Joiners");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "p", 31);
      \u0275\u0275text(52, "New employees who joined recently");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "div", 32);
      \u0275\u0275repeaterCreate(54, Home_For_55_Template, 12, 3, "div", 33, _forTrack2);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 34)(57, "h4", 16);
      \u0275\u0275text(58, "Monthly Leave Summary");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "p", 35);
      \u0275\u0275text(60, "Overview for this month");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "div", 36)(62, "div", 37)(63, "span", 38);
      \u0275\u0275text(64, "Casual Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "span", 39);
      \u0275\u0275text(66, "12 days");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(67, "div", 40);
      \u0275\u0275element(68, "div", 41);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "div", 37)(70, "span", 38);
      \u0275\u0275text(71, "Sick Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "span", 39);
      \u0275\u0275text(73, "5 days");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(74, "div", 40);
      \u0275\u0275element(75, "div", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "div", 37)(77, "span", 38);
      \u0275\u0275text(78, "Earned Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "span", 39);
      \u0275\u0275text(80, "8 days");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(81, "div", 40);
      \u0275\u0275element(82, "div", 43);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(83, "div", 44)(84, "span", 38);
      \u0275\u0275text(85, "Total Leave Days: ");
      \u0275\u0275elementStart(86, "span", 45);
      \u0275\u0275text(87, "25");
      \u0275\u0275elementEnd()()()()()()();
    }
    if (rf & 2) {
      const picker_r5 = \u0275\u0275reference(32);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("Welcome back, ", ctx.currentUser);
      \u0275\u0275advance(11);
      \u0275\u0275repeater(ctx.keyMetrics);
      \u0275\u0275advance(14);
      \u0275\u0275property("matDatepicker", picker_r5);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedDate);
      \u0275\u0275property("min", ctx.minDate)("max", ctx.maxDate);
      \u0275\u0275advance();
      \u0275\u0275property("for", picker_r5);
      \u0275\u0275advance(16);
      \u0275\u0275repeater(ctx.eventsInJune);
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.recentJoiners);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    MatDatepickerModule,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatInputModule,
    MatInput,
    MatFormField,
    MatSuffix,
    MatFormFieldModule,
    MatNativeDateModule
  ], encapsulation: 2 });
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
    ], template: `<main class="flex-1 p-6 overflow-auto "> \r
      <div class="flex justify-between items-center" style="margin-bottom: 1%;">\r
        <div>\r
          <h2 class="text-3xl font-semibold text-[var(--THEME_COLOR_RED)] mb-1">Welcome back, {{ currentUser }}</h2>\r
          <p class="text-[var(--PARA_TEXT_COLOR)]">Here's what's happening with your team today.</p>\r
        </div>\r
        <button (click)="addNewEmployee()" \r
                class="bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)] hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)] text-[var(--ACTION_BUTTON_TEXT_COLOR)] px-4 py-2 rounded-lg flex items-center transition-colors">\r
          <i class="fas fa-plus mr-2"></i>\r
          Add New Employee\r
        </button>\r
      </div>\r
\r
      <div style="margin-bottom: 1%;">\r
        <h3 class="text-lg font-semibold text-gray-900 flex items-center" style="margin-bottom: 0.7%;">\r
          <i class="fas fa-chart-line text-red-500 pr-2"></i>\r
          Key Metrics\r
        </h3>\r
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">\r
          @for (metric of keyMetrics; track metric.title) {\r
            <div [class]="metric.color" class="p-5 rounded-lg border">\r
              <div class="flex items-center mb-3">\r
                <i [class]="'fas ' + metric.icon + ' text-red-500 text-lg p-2'"></i>\r
              </div>\r
              <div class="text-2xl font-bold text-gray-900 mb-1">{{ metric.value }}</div>\r
              <div class="text-sm font-medium text-gray-700 mb-1">{{ metric.title }}</div>\r
              <div class="text-xs text-gray-500">{{ metric.change }}</div>\r
            </div>\r
          }\r
        </div>\r
      </div>\r
\r
      <div class="mb-8">\r
        <h3 class="text-lg font-semibold text-gray-900 flex items-center" style="margin-bottom: 0.7%;">\r
          <i class="fas fa-th-large text-red-500 pr-2"></i>\r
          Overview Panels\r
        </h3>\r
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[45vh]">\r
          <div class="bg-white rounded-xl border p-5 shadow-md">\r
            <h4 class="font-semibold text-gray-900 mb-2 text-lg">Events</h4>\r
            <p class="text-sm text-gray-500 mb-4">Birthdays & holiday at glance</p>\r
            <div style="margin-top: 2%;">\r
              <mat-form-field appearance="outline" class="w-full">\r
                <input matInput \r
                       [matDatepicker]="picker" \r
                       [(ngModel)]="selectedDate"\r
                       (dateChange)="onDateChange($event.value)"\r
                       [min]="minDate"\r
                       [max]="maxDate"\r
                       placeholder="Choose a date">\r
                <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                <mat-datepicker #picker></mat-datepicker>\r
              </mat-form-field>\r
            </div>\r
            <div class="mb-4">\r
              <h5 class="text-sm font-medium text-gray-900 mb-2">Quick Actions</h5>\r
              <div class="flex flex-wrap gap-2">\r
                <button (click)="setToday()" \r
                        class="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">\r
                  Today\r
                </button>\r
                <button (click)="setNextWeek()" \r
                        class="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors">\r
                  Next Week\r
                </button>\r
                <button (click)="setNextMonth()" \r
                        class="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors">\r
                  Next Month\r
                </button>\r
              </div>\r
            </div>\r
            <div>\r
              <h5 class="text-sm font-medium text-gray-900 mb-2" style="margin-top: 2%;">Upcoming Events</h5>\r
              @for (event of eventsInJune; track event.name) {\r
                <div class="flex items-center mb-2 gap-2">\r
                  <i class="fas fa-gift text-red-500 mr-2"></i>\r
                  <div>\r
                    <div class="text-sm font-medium text-gray-900">{{ event.name }}</div>\r
                    <div class="text-xs text-gray-500">{{ event.date }}</div>\r
                  </div>\r
                </div>\r
              }\r
            </div>\r
          </div>\r
\r
          <div class="bg-white rounded-lg border p-6">\r
            <h4 class="font-semibold text-gray-900 mb-2 text-lg">Recent Joiners</h4>\r
            <p class="text-sm text-gray-500 pb-2">New employees who joined recently</p>\r
            \r
            <div class="space-y-3">\r
              @for (joiner of recentJoiners; track joiner.email) {\r
                <div class="flex items-center justify-between">\r
                  <div class="flex items-center w-[50%] gap-2 pb-1">\r
                    <div class="w-8 h-8 bg-gray-300 rounded-full mr-3 flex items-center justify-center">\r
                      <span class="text-xs font-medium text-gray-600">OM</span>\r
                    </div>\r
                    <div>\r
                      <div class="text-sm font-medium text-gray-900">{{ joiner.name }}</div>\r
                      <div class="text-xs text-gray-500">{{ joiner.email }}</div>\r
                    </div>\r
                  </div>\r
                  <div class="text-xs text-gray-500">{{ joiner.date }}</div>\r
                </div>\r
              }\r
            </div>\r
          </div>\r
\r
          <div class="bg-white rounded-2xl border p-6 shadow-md flex flex-col justify-between h-full">\r
            <h4 class="font-semibold text-gray-900 mb-2 text-lg">Monthly Leave Summary</h4>\r
            <p class="text-base text-[var(--PARA_TEXT_COLOR)]" style="margin-bottom: 2%;">Overview for this month</p>\r
            <div class="flex flex-col flex-1">\r
              <div class="flex items-center justify-between mb-1">\r
                <span class="font-semibold text-gray-900">Casual Leave</span>\r
                <span class="text-gray-400 font-semibold">12 days</span>\r
              </div>\r
              <div class="w-full h-2 bg-gray-200 rounded-full" style="margin-bottom: 2%;">\r
                <div class="h-2 bg-blue-500 rounded-full" style="width: 48%"></div>\r
              </div>\r
              <div class="flex items-center justify-between mb-1">\r
                <span class="font-semibold text-gray-900">Sick Leave</span>\r
                <span class="text-gray-400 font-semibold">5 days</span>\r
              </div>\r
              <div class="w-full h-2 bg-gray-200 rounded-full" style="margin-bottom: 2%;">\r
                <div class="h-2 bg-yellow-400 rounded-full" style="width: 20%"></div>\r
              </div>\r
              <div class="flex items-center justify-between mb-1">\r
                <span class="font-semibold text-gray-900">Earned Leave</span>\r
                <span class="text-gray-400 font-semibold">8 days</span>\r
              </div>\r
              <div class="w-full h-2 bg-gray-200 rounded-full" style="margin-bottom: 2%;">\r
                <div class="h-2 bg-green-500 rounded-full" style="width: 32%"></div>\r
              </div>\r
            </div>\r
            <div class="flex justify-end mt-4">\r
              <span class="font-semibold text-gray-900">Total Leave Days: <span class="font-bold">25</span></span>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
  </main>` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Home, { className: "Home", filePath: "src/components/home/home.ts", lineNumber: 21 });
})();
export {
  Home
};
//# sourceMappingURL=chunk-SM63QMEC.js.map
