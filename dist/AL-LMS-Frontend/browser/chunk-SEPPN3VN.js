import {
  ActivatedRoute
} from "./chunk-MZWXCUPA.js";
import "./chunk-R3EPSYKJ.js";
import "./chunk-NTXSY4GD.js";
import {
  CommonModule,
  DatePipe,
  NgForOf,
  NgIf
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
  ɵɵinterpolate,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-B4KHZMIM.js";

// src/employee-module/leave-module/history-leave-detail/history-leave-detail.ts
function HistoryLeaveDetail_span_110_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, ", ");
    \u0275\u0275elementEnd();
  }
}
function HistoryLeaveDetail_span_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "span", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 3);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, HistoryLeaveDetail_span_110_span_5_Template, 2, 0, "span", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const recipient_r1 = ctx.$implicit;
    const last_r2 = ctx.last;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", recipient_r1.split("(")[0], " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" (", recipient_r1.split("(")[1], " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !last_r2);
  }
}
var HistoryLeaveDetail = class _HistoryLeaveDetail {
  route;
  appliedDate = /* @__PURE__ */ new Date("2025-07-09");
  approver = "John Doe";
  approvalDate = "09 July, 2025";
  approvalTime = "11:11 PM";
  leave = {
    fromDate: /* @__PURE__ */ new Date("2025-07-10"),
    toDate: /* @__PURE__ */ new Date("2025-07-10"),
    duration: "01",
    session1: 1,
    session2: 2,
    balance: "01",
    type: "Casual Leave - CL",
    reason: "Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.",
    contact: "67XXXXXXXX",
    attachment: {
      name: "medical.certificate.pdf",
      size: "145 KB \xB7 PDF document",
      url: "/assets/files/medical.certificate.pdf"
    },
    ccRecipients: [
      "Olivia Martin(AL075)",
      "Olivia Martin(AL075)",
      "Olivia Martin(AL075)",
      "Olivia Martin(AL075)"
    ]
  };
  constructor(route) {
    this.route = route;
  }
  ngOnInit() {
    const leaveId = this.route.snapshot.paramMap.get("id");
    console.log("Leave ID:", leaveId);
  }
  static \u0275fac = function HistoryLeaveDetail_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HistoryLeaveDetail)(\u0275\u0275directiveInject(ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HistoryLeaveDetail, selectors: [["app-history-leave-detail"]], decls: 111, vars: 27, consts: [[1, "container", "card", "px-4", "py-3", "bg-white"], [1, "mb-4"], [1, "fw-medium"], [1, "text-muted"], [1, "row", "gy-4"], [1, "col-lg-6"], [1, "border", "rounded-3", "p-4", "shadow-sm", "h-100"], [1, "d-flex", "align-items-center", "mb-3"], [1, "me-2", "rounded-circle", "bg-warning", 2, "width", "10px", "height", "10px"], [1, ""], [1, "fw-semibold"], [1, "rounded-2", "p-3", "mb-3", "text-center", "card1"], [1, "row"], [1, "col-4"], [1, "text-muted", "mb-1"], [1, "fw-semibold", "mb-0"], [1, "text-muted", "small"], [1, "fw-bold", "text-warning", "mb-0"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "text-muted", "me-2"], [1, "mt-2"], [1, "badge", "bg-light", "r-color", "border", "leave-status", "rounded-pill", "px-3", "py-2"], [1, "fw-semibold", "mb-3"], [1, "bi", "bi-clock", "me-2", "r-color"], [1, "d-flex", "align-items-start"], [1, "d-flex", "flex-column", "align-items-center", "me-3"], [1, "rounded-circle", "r-bg", "border", 2, "width", "14px", "height", "14px"], [1, "flex-grow-1", "line-s", 2, "height", "126px"], [1, "rounded-circle", "bg-light", "border", "border-muted", 2, "width", "14px", "height", "14px"], [1, "", 2, "width", "100%"], [1, "mb-1"], [1, "badge", "badge-pending"], [1, "mb-2", "text-muted"], ["placeholder", "Add a comment (optional)", "rows", "2", 1, "form-control", "mb-2"], [1, "badge", "badge-approved"], [1, "fw-medium", "mt-4", "mb-0"], [1, "border", "rounded-3", "shadow-sm", "mt-3"], [1, "table-responsive"], [1, "table", "table-borderless", "align-middle", "mb-0"], [1, "border-bottom"], [1, "d-inline-flex", "align-items-center", "border", "p-2", "rounded-3", "bg-light"], [1, "bi", "bi-file-earmark-pdf-fill", "text-danger", "me-2", "fs-5"], [1, "me-3", "s-text"], [1, "text-muted", "s-text"], ["download", "", 3, "href"], [1, "bi", "bi-download", "fs-5"], [4, "ngFor", "ngForOf"], [4, "ngIf"]], template: function HistoryLeaveDetail_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h4", 2);
      \u0275\u0275text(3, "Leave Request");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "date");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 4)(8, "div", 5)(9, "div", 6)(10, "div", 7);
      \u0275\u0275element(11, "span", 8);
      \u0275\u0275elementStart(12, "span", 9);
      \u0275\u0275text(13, "Pending With");
      \u0275\u0275elementEnd();
      \u0275\u0275text(14, "\xA0 ");
      \u0275\u0275elementStart(15, "span", 10);
      \u0275\u0275text(16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 11)(18, "div", 12)(19, "div", 13)(20, "p", 14);
      \u0275\u0275text(21, "From Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "p", 15);
      \u0275\u0275text(23);
      \u0275\u0275pipe(24, "date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p", 16);
      \u0275\u0275text(26);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 13)(28, "p", 14);
      \u0275\u0275text(29, "To Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "p", 15);
      \u0275\u0275text(31);
      \u0275\u0275pipe(32, "date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "p", 16);
      \u0275\u0275text(34);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 13)(36, "p", 14);
      \u0275\u0275text(37, "Duration");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "p", 17);
      \u0275\u0275text(39);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "p", 16);
      \u0275\u0275text(41, "Day");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(42, "div", 18)(43, "div")(44, "span", 19);
      \u0275\u0275text(45, "Available Balance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "span", 10);
      \u0275\u0275text(47);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 20)(49, "span", 21);
      \u0275\u0275text(50);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(51, "div", 5)(52, "div", 6)(53, "h5", 22);
      \u0275\u0275element(54, "i", 23);
      \u0275\u0275text(55, " Application Timeline ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "div", 24)(57, "div", 25);
      \u0275\u0275element(58, "div", 26)(59, "div", 27)(60, "div", 28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "div", 29)(62, "p", 30)(63, "span", 31);
      \u0275\u0275text(64, "Pending Approval");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(65, "p", 32);
      \u0275\u0275text(66, "Awaiting approval from ");
      \u0275\u0275elementStart(67, "strong", 10);
      \u0275\u0275text(68);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(69, "textarea", 33);
      \u0275\u0275elementStart(70, "span", 34);
      \u0275\u0275text(71, "Approved");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(72, "h5", 35);
      \u0275\u0275text(73, "Request Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "div", 36)(75, "div", 37)(76, "table", 38)(77, "tbody")(78, "tr", 39)(79, "th", 3);
      \u0275\u0275text(80, "Applying To");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "td", 3);
      \u0275\u0275text(82);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(83, "tr", 39)(84, "th", 3);
      \u0275\u0275text(85, "Reason");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "td", 3);
      \u0275\u0275text(87);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(88, "tr", 39)(89, "th", 3);
      \u0275\u0275text(90, "Contact");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(91, "td", 3);
      \u0275\u0275text(92);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(93, "tr", 39)(94, "th", 3);
      \u0275\u0275text(95, "Attachments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "td")(97, "div", 40);
      \u0275\u0275element(98, "i", 41);
      \u0275\u0275elementStart(99, "div", 42)(100, "strong");
      \u0275\u0275text(101);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "div", 43);
      \u0275\u0275text(103);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(104, "a", 44);
      \u0275\u0275element(105, "i", 45);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(106, "tr", 39)(107, "th", 3);
      \u0275\u0275text(108, "CC Recipients");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "td");
      \u0275\u0275template(110, HistoryLeaveDetail_span_110_Template, 6, 3, "span", 46);
      \u0275\u0275elementEnd()()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("Applied on ", \u0275\u0275pipeBind2(6, 18, ctx.appliedDate, "dd MMM, yyyy"));
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(ctx.approver);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 21, ctx.leave.fromDate, "MMMM dd, yyyy"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Session ", ctx.leave.session1);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(32, 24, ctx.leave.toDate, "MMMM dd, yyyy"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Session ", ctx.leave.session2);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.leave.duration);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.leave.balance);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.leave.type, " ");
      \u0275\u0275advance(18);
      \u0275\u0275textInterpolate(ctx.approver);
      \u0275\u0275advance(14);
      \u0275\u0275textInterpolate(ctx.approver);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.leave.reason);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.leave.contact);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.leave.attachment.name);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.leave.attachment.size);
      \u0275\u0275advance();
      \u0275\u0275property("href", \u0275\u0275interpolate(ctx.leave.attachment.url), \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngForOf", ctx.leave.ccRecipients);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe], styles: ["\n\n.container[_ngcontent-%COMP%] {\n  border-radius: 15px;\n}\n.card1[_ngcontent-%COMP%] {\n  background-color: #FFFAEF;\n  border: 0.5px solid #EAB308;\n}\n.leave-status[_ngcontent-%COMP%] {\n  border: 0.5px solid #FF0000 !important;\n  font-weight: 500;\n}\n.text-muted[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.badge-pending[_ngcontent-%COMP%] {\n  color: #EAB308;\n  background: #fff2c9;\n}\n.badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 500;\n  border-radius: 10px;\n  padding: 5px 9px;\n}\n.badge-approved[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #035B03;\n}\n.line-s[_ngcontent-%COMP%] {\n  width: 4px;\n  background:\n    linear-gradient(\n      to bottom,\n      #ff0000 0%,\n      #ff4444 20%,\n      #ff8888 40%,\n      #ffcccc 60%,\n      #ffcccc 90%,\n      #ffffff 100%);\n}\ntr[_ngcontent-%COMP%] {\n  height: 4rem;\n}\ntr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  width: 20%;\n  padding-left: 1rem;\n}\n.s-text[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n/*# sourceMappingURL=history-leave-detail.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HistoryLeaveDetail, [{
    type: Component,
    args: [{ selector: "app-history-leave-detail", imports: [CommonModule], template: `<div class="container card px-4 py-3  bg-white">\r
  <!-- Header -->\r
  <div class="mb-4">\r
    <h4 class="fw-medium">Leave Request</h4>\r
    <p class="text-muted">Applied on {{ appliedDate | date: 'dd MMM, yyyy' }}</p>\r
  </div>\r
\r
  <!-- Request Summary -->\r
  <div class="row gy-4">\r
    <!-- Pending Card -->\r
    <div class="col-lg-6">\r
      <div class="border rounded-3 p-4 shadow-sm h-100">\r
        <div class="d-flex align-items-center mb-3">\r
          <span class="me-2 rounded-circle bg-warning" style="width: 10px; height: 10px;"></span>\r
          <span class="">Pending With</span>&nbsp;\r
          <!-- {{ approver }} -->\r
          <span class="fw-semibold">{{ approver }}</span>\r
        </div>\r
\r
        <div class=" rounded-2 p-3 mb-3 text-center card1">\r
          <div class="row">\r
            <div class="col-4">\r
              <p class="text-muted mb-1">From Date</p>\r
              <p class="fw-semibold mb-0">{{ leave.fromDate | date: 'MMMM dd, yyyy' }}</p>\r
              <p class="text-muted small">Session {{ leave.session1 }}</p>\r
            </div>\r
            <div class="col-4">\r
              <p class="text-muted mb-1">To Date</p>\r
              <p class="fw-semibold mb-0">{{ leave.toDate | date: 'MMMM dd, yyyy' }}</p>\r
              <p class="text-muted small">Session {{ leave.session2 }}</p>\r
            </div>\r
            <div class="col-4">\r
              <p class="text-muted mb-1">Duration</p>\r
              <p class="fw-bold text-warning mb-0">{{ leave.duration }}</p>\r
              <p class="text-muted small">Day</p>\r
            </div>\r
          </div>\r
        </div>\r
\r
        <div class="d-flex justify-content-between align-items-center">\r
            <div>\r
                 <span class="text-muted me-2">Available Balance</span>\r
          <span class="fw-semibold">{{ leave.balance }}</span>\r
            </div>\r
            <div class="mt-2">\r
          <span class="badge bg-light r-color border leave-status rounded-pill px-3 py-2">\r
            {{ leave.type }}\r
          </span>\r
        </div>\r
         \r
        </div>\r
        \r
      </div>\r
    </div>\r
\r
    <!-- Timeline Card -->\r
    <div class="col-lg-6">\r
      <div class="border rounded-3 p-4 shadow-sm h-100">\r
        <h5 class="fw-semibold mb-3">\r
          <i class="bi bi-clock me-2 r-color"></i> Application Timeline\r
        </h5>\r
\r
        <div class="d-flex align-items-start">\r
          <div class="d-flex flex-column align-items-center me-3">\r
            <div class="rounded-circle r-bg border " style="width: 14px; height: 14px;"></div>\r
            <div class="flex-grow-1 line-s  " style="height: 126px;"></div>\r
            <div class="rounded-circle bg-light border border-muted" style="width: 14px; height: 14px;"></div>\r
          </div>\r
\r
          <div class="" style="width: 100%;"> \r
            <p class="mb-1">\r
              <span class="badge badge-pending ">Pending Approval</span>\r
            </p>\r
            <p class="mb-2 text-muted">Awaiting approval from <strong class="fw-semibold">{{ approver }}</strong></p>\r
            <textarea class="form-control mb-2" placeholder="Add a comment (optional)" rows="2"></textarea>\r
            <span class="badge badge-approved  ">Approved</span>\r
             <!-- <div class="d-flex align-items-center text-muted mt-1">\r
            <i class="bi bi-calendar-event me-2"></i>\r
            <span class="me-4">{{ approvalDate }}</span>\r
            <span>{{ approvalTime }}</span>\r
            </div> -->\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Request Details -->\r
       <h5 class="fw-medium mt-4 mb-0">Request Details</h5>\r
\r
  <div class="border rounded-3  shadow-sm mt-3">\r
    <!-- <h5 class="fw-semibold mb-3">Request Details</h5> -->\r
\r
    <div class="table-responsive">\r
      <table class="table table-borderless align-middle mb-0">\r
        <tbody>\r
          <tr class="border-bottom ">\r
            <th class="text-muted">Applying To</th>\r
            <td class="text-muted">{{ approver }}</td>\r
          </tr>\r
          <tr class="border-bottom">\r
            <th class="text-muted">Reason</th>\r
            <td class="text-muted">{{ leave.reason }}</td>\r
          </tr>\r
          <tr class="border-bottom">\r
            <th class="text-muted">Contact</th>\r
            <td class="text-muted">{{ leave.contact }}</td>\r
          </tr>\r
          <tr class="border-bottom">\r
            <th class="text-muted">Attachments</th>\r
            <td>\r
              <div class="d-inline-flex align-items-center border p-2 rounded-3 bg-light">\r
                <i class="bi bi-file-earmark-pdf-fill text-danger me-2 fs-5"></i>\r
                <div class="me-3 s-text">\r
                  <strong>{{ leave.attachment.name }}</strong>\r
                  <div class="text-muted s-text">{{ leave.attachment.size }}</div>\r
                </div>\r
                <a href="{{ leave.attachment.url }}" download>\r
                  <i class="bi bi-download fs-5"></i>\r
                </a>\r
              </div>\r
            </td>\r
          </tr>\r
          <tr class="border-bottom">\r
            <th class="text-muted">CC Recipients</th>\r
            <td>\r
              <span *ngFor="let recipient of leave.ccRecipients; let last = last">\r
                <span class="fw-semibold">\r
                 {{ recipient.split('(')[0] }}\r
                </span>\r
                <span class="text-muted">\r
                ({{ recipient.split('(')[1] }}\r
                </span>\r
\r
                <!-- {{ recipient }} -->\r
                <span *ngIf="!last">, </span>\r
              </span>\r
            </td>\r
          </tr>\r
        </tbody>\r
      </table>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/employee-module/leave-module/history-leave-detail/history-leave-detail.css */\n.container {\n  border-radius: 15px;\n}\n.card1 {\n  background-color: #FFFAEF;\n  border: 0.5px solid #EAB308;\n}\n.leave-status {\n  border: 0.5px solid #FF0000 !important;\n  font-weight: 500;\n}\n.text-muted {\n  font-size: 14px;\n}\n.badge-pending {\n  color: #EAB308;\n  background: #fff2c9;\n}\n.badge {\n  font-size: 10px;\n  font-weight: 500;\n  border-radius: 10px;\n  padding: 5px 9px;\n}\n.badge-approved {\n  background: #DCFCE7;\n  color: #035B03;\n}\n.line-s {\n  width: 4px;\n  background:\n    linear-gradient(\n      to bottom,\n      #ff0000 0%,\n      #ff4444 20%,\n      #ff8888 40%,\n      #ffcccc 60%,\n      #ffcccc 90%,\n      #ffffff 100%);\n}\ntr {\n  height: 4rem;\n}\ntr th {\n  width: 20%;\n  padding-left: 1rem;\n}\n.s-text {\n  font-size: 11px;\n}\n/*# sourceMappingURL=history-leave-detail.css.map */\n"] }]
  }], () => [{ type: ActivatedRoute }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HistoryLeaveDetail, { className: "HistoryLeaveDetail", filePath: "src/employee-module/leave-module/history-leave-detail/history-leave-detail.ts", lineNumber: 11 });
})();
export {
  HistoryLeaveDetail
};
//# sourceMappingURL=chunk-SEPPN3VN.js.map
