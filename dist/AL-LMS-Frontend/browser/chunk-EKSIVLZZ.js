import {
  EmployeeModuleService
} from "./chunk-PZFZY6LR.js";
import {
  AsyncPipe,
  CommonModule,
  DecimalPipe,
  NgClass,
  NgForOf,
  NgStyle
} from "./chunk-WFZDCTH6.js";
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-B4KHZMIM.js";

// src/employee-module/leave-summary/leave-summary.ts
var _c0 = () => ({ color: "#fff" });
function LeaveSummary_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 6);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "h3", 7);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "small", 8);
    \u0275\u0275text(12, "/ ");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275pipe(15, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 9);
    \u0275\u0275element(17, "div", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 11)(19, "small");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "small");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const card_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "bg-" + card_r1.leave_type_code);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r1.leave_type_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "badge-" + card_r1.leave_type_code)("ngStyle", \u0275\u0275pureFunction0(24, _c0));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", card_r1.leave_type_code, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", card_r1.remaining % 1 === 0 ? \u0275\u0275pipeBind2(9, 12, card_r1.remaining, "1.0-0") : \u0275\u0275pipeBind2(10, 15, card_r1.remaining, "1.1-2"), " days ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", card_r1.total_allocated % 1 === 0 ? \u0275\u0275pipeBind2(14, 18, card_r1.total_allocated, "1.0-0") : \u0275\u0275pipeBind2(15, 21, card_r1.total_allocated, "1.1-2"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", +card_r1.remaining / +card_r1.total_allocated * 100, "%");
    \u0275\u0275property("ngClass", "badge-" + card_r1.leave_type_code);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Used: ", card_r1.used, " days");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Remaining: ", card_r1.remaining, " days");
  }
}
var LeaveSummary = class _LeaveSummary {
  _leaveService;
  // @Input() leaveCards: LeaveStat[] = [];
  leaveCards = [];
  leaveData$;
  constructor(_leaveService) {
    this._leaveService = _leaveService;
  }
  ngOnInit() {
    this.leaveData$ = this._leaveService.leave$;
  }
  static \u0275fac = function LeaveSummary_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LeaveSummary)(\u0275\u0275directiveInject(EmployeeModuleService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveSummary, selectors: [["app-leave-summary"]], decls: 4, vars: 3, consts: [[1, "container"], [1, "row"], ["class", " col-sm-6 col-md-6 col-lg-4  mb-3", 4, "ngFor", "ngForOf"], [1, "col-sm-6", "col-md-6", "col-lg-4", "mb-3"], [1, "card", "p-3", "shadow-sm", "border-0", 3, "ngClass"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "badge", "rounded-pill", 3, "ngClass", "ngStyle"], [1, "mt-2", "mb-1", "text-center"], [1, "text-muted", "text-center"], [1, "progress", "mt-2", 2, "height", "5px"], ["role", "progressbar", 1, "progress-bar", 3, "ngClass"], [1, "d-flex", "justify-content-between", "mt-1", "text-muted"]], template: function LeaveSummary_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275template(2, LeaveSummary_div_2_Template, 23, 25, "div", 2);
      \u0275\u0275pipe(3, "async");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", \u0275\u0275pipeBind1(3, 1, ctx.leaveData$));
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgStyle, AsyncPipe, DecimalPipe], styles: ["\n\n.card[_ngcontent-%COMP%] {\n  width: auto;\n}\n.container[_ngcontent-%COMP%] {\n  padding: 0;\n  max-width: -webkit-fill-available;\n}\n.bg-CL[_ngcontent-%COMP%] {\n  background-color: #f4433620;\n}\n.bg-WH[_ngcontent-%COMP%] {\n  background-color: #fbc02d20;\n}\n.bg-EL[_ngcontent-%COMP%] {\n  background-color: #2196f320;\n}\n.badge-CL[_ngcontent-%COMP%] {\n  background-color: #f44336;\n}\n.badge-WH[_ngcontent-%COMP%] {\n  background-color: #fbc02d;\n}\n.badge-CL[_ngcontent-%COMP%] {\n  background-color: #f44336;\n}\n.badge-EL[_ngcontent-%COMP%] {\n  background-color: #2196f3;\n}\n/*# sourceMappingURL=leave-summary.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveSummary, [{
    type: Component,
    args: [{ selector: "app-leave-summary", imports: [CommonModule], template: `<div class="container">\r
\r
<div class="row">\r
\r
  <div class=" col-sm-6 col-md-6 col-lg-4  mb-3" *ngFor="let card of leaveData$ | async">\r
    \r
    <!-- <div class="card p-3 shadow-sm border-0" [ngStyle]="{'background-color': card.color + '20'}"> -->\r
      <div class="card p-3 shadow-sm border-0" [ngClass]="'bg-' + card.leave_type_code">\r
\r
      <div class="d-flex justify-content-between align-items-center">\r
        <strong>{{ card.leave_type_name }}</strong>\r
        <span class="badge rounded-pill"  [ngClass]="'badge-'+card.leave_type_code" [ngStyle]="{ color: '#fff'}">\r
          {{ card.leave_type_code }}\r
        </span>\r
      </div>\r
      <h3 class="mt-2 mb-1 text-center">\r
        <!-- {{card.remaining}} days -->\r
         {{card.remaining % 1 === 0 ? (card.remaining | number: '1.0-0'): (card.remaining | number: '1.1-2') }} days\r
      </h3>\r
      <small class="text-muted text-center">/\r
        <!-- {{ card.total_allocated }} days -->\r
      {{card.total_allocated % 1 === 0 ? (card.total_allocated | number: '1.0-0'):(card.total_allocated | number : '1.1-2')  }}\r
      </small>\r
      <div class="progress mt-2" style="height: 5px;">\r
        <div class="progress-bar" role="progressbar"\r
          [style.width.%]="(+card.remaining/+card.total_allocated)*100"\r
           [ngClass]="'badge-'+card.leave_type_code">\r
        </div>\r
      </div>\r
      <div class="d-flex justify-content-between mt-1 text-muted">\r
        <small>Used: {{ card.used }} days</small>\r
        <small>Remaining: {{ card.remaining }} days</small>\r
      </div>\r
    </div>\r
  </div>\r
      </div>\r
</div>`, styles: ["/* src/employee-module/leave-summary/leave-summary.css */\n.card {\n  width: auto;\n}\n.container {\n  padding: 0;\n  max-width: -webkit-fill-available;\n}\n.bg-CL {\n  background-color: #f4433620;\n}\n.bg-WH {\n  background-color: #fbc02d20;\n}\n.bg-EL {\n  background-color: #2196f320;\n}\n.badge-CL {\n  background-color: #f44336;\n}\n.badge-WH {\n  background-color: #fbc02d;\n}\n.badge-CL {\n  background-color: #f44336;\n}\n.badge-EL {\n  background-color: #2196f3;\n}\n/*# sourceMappingURL=leave-summary.css.map */\n"] }]
  }], () => [{ type: EmployeeModuleService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveSummary, { className: "LeaveSummary", filePath: "src/employee-module/leave-summary/leave-summary.ts", lineNumber: 24 });
})();

export {
  LeaveSummary
};
//# sourceMappingURL=chunk-EKSIVLZZ.js.map
