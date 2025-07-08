import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-SFSZ26AI.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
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
  ɵɵpureFunction2,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AXG3GQSV.js";

// src/components/employee-management/profile/profile.ts
var _c0 = (a0, a1) => ({ "active": a0, "inactive": a1 });
function Profile_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "span", 4);
    \u0275\u0275text(4, "Employee Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 5);
    \u0275\u0275listener("click", function Profile_div_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 6);
    \u0275\u0275text(8, "Detailed information about the employee.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 7)(10, "div", 8);
    \u0275\u0275element(11, "div", 9);
    \u0275\u0275elementStart(12, "div", 10)(13, "div", 11);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 12);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 13)(18, "span");
    \u0275\u0275text(19, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 14);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 15);
    \u0275\u0275element(23, "input", 16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 17)(25, "div", 18);
    \u0275\u0275text(26, "Job Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 19)(28, "div", 20)(29, "div")(30, "span", 21);
    \u0275\u0275text(31, "Employee ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "br");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div")(35, "span", 21);
    \u0275\u0275text(36, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "br");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 20)(40, "div")(41, "span", 21);
    \u0275\u0275text(42, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275element(43, "br");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div")(46, "span", 21);
    \u0275\u0275text(47, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275element(48, "br");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 20)(51, "div")(52, "span", 21);
    \u0275\u0275text(53, "Joining Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(54, "br");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(56, "div", 17)(57, "div", 18);
    \u0275\u0275text(58, "Personal Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 22)(60, "span", 23);
    \u0275\u0275text(61, "\u26A0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "span", 24);
    \u0275\u0275text(63, "Incomplete Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "div", 25);
    \u0275\u0275text(65, "Some personal details are missing. Click 'Edit' to update the profile.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "div", 17)(67, "div", 18);
    \u0275\u0275text(68, "Financial & Compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 22)(70, "span", 23);
    \u0275\u0275text(71, "\u26A0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "span", 24);
    \u0275\u0275text(73, "Information Missing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "div", 25);
    \u0275\u0275text(75, "Some personal details are missing. Click 'Edit' to update the profile.");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.emailId);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(10, _c0, (ctx_r1.user == null ? null : ctx_r1.user.status) === "Active", (ctx_r1.user == null ? null : ctx_r1.user.status) !== "Active"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.status);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", (ctx_r1.user == null ? null : ctx_r1.user.status) === "Active");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.userId);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.designation);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.department);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.role);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.user == null ? null : ctx_r1.user.joining_date);
  }
}
var Profile = class _Profile {
  open = false;
  close = new EventEmitter();
  user = null;
  ngOnInit() {
    const cookie = document.cookie.split("; ").find((row) => row.startsWith("loggedInUser="));
    if (cookie) {
      try {
        this.user = JSON.parse(decodeURIComponent(cookie.split("=")[1]));
      } catch {
      }
    }
  }
  onClose() {
    this.close.emit();
  }
  static \u0275fac = function Profile_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Profile)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Profile, selectors: [["app-profile"]], inputs: { open: "open" }, outputs: { close: "close" }, decls: 1, vars: 1, consts: [["class", "profile-modal-overlay", 4, "ngIf"], [1, "profile-modal-overlay"], [1, "profile-modal-dialog"], [1, "profile-modal-header"], [1, "profile-modal-title"], [1, "profile-close-btn", 3, "click"], [1, "profile-modal-desc"], [1, "profile-main"], [1, "profile-user-card"], [1, "profile-avatar"], [1, "profile-user-info"], [1, "profile-user-name"], [1, "profile-user-email"], [1, "profile-status"], [3, "ngClass"], [1, "profile-status-toggle"], ["type", "checkbox", "disabled", "", 3, "checked"], [1, "profile-section"], [1, "profile-section-title"], [1, "profile-job-info-box"], [1, "profile-job-row"], [1, "profile-label"], [1, "profile-warning-box"], [1, "profile-warning-icon"], [1, "profile-warning-title"], [1, "profile-warning-desc"]], template: function Profile_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, Profile_div_0_Template, 76, 13, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.open);
    }
  }, dependencies: [CommonModule, NgClass, NgIf], styles: ["\n\n.profile-modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.profile-modal-dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  width: 420px;\n  max-width: 95vw;\n  max-height: 95vh;\n  overflow-y: auto;\n  box-shadow: 0 4px 32px rgba(0, 0, 0, 0.18);\n  padding: 0 0 24px 0;\n  position: relative;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n}\n.profile-modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 24px 24px 8px 24px;\n}\n.profile-modal-title[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: bold;\n  color: #FF0000;\n}\n.profile-close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 2rem;\n  cursor: pointer;\n  color: #888;\n}\n.profile-modal-desc[_ngcontent-%COMP%] {\n  color: #888;\n  margin-bottom: 16px;\n  padding: 0 24px;\n}\n.profile-main[_ngcontent-%COMP%] {\n  padding: 0 24px;\n}\n.profile-user-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: #fafbfc;\n  border-radius: 12px;\n  border: 1px solid #e5e7eb;\n  padding: 18px 18px 18px 18px;\n  margin-bottom: 18px;\n  gap: 18px;\n}\n.profile-avatar[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #e0e0e0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.2rem;\n}\n.profile-user-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.profile-user-name[_ngcontent-%COMP%] {\n  font-weight: bold;\n  font-size: 1.1rem;\n}\n.profile-user-email[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 0.95rem;\n}\n.profile-status[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n}\n.profile-status[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n.profile-status[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  color: #008000;\n  font-weight: bold;\n}\n.profile-status[_ngcontent-%COMP%]   .inactive[_ngcontent-%COMP%] {\n  color: #b40606;\n  font-weight: bold;\n}\n.profile-status-toggle[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: #FF0000;\n  width: 32px;\n  height: 18px;\n}\n.profile-section[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.profile-section-title[_ngcontent-%COMP%] {\n  font-weight: bold;\n  font-size: 1.1rem;\n  margin-bottom: 8px;\n}\n.profile-job-info-box[_ngcontent-%COMP%] {\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  padding: 16px;\n  background: #fff;\n  margin-bottom: 8px;\n}\n.profile-job-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 8px;\n  gap: 24px;\n}\n.profile-label[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 0.95rem;\n}\n.profile-warning-box[_ngcontent-%COMP%] {\n  border: 2px solid #ffd700;\n  background: #fffbe6;\n  border-radius: 8px;\n  padding: 12px 16px;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 8px;\n}\n.profile-warning-icon[_ngcontent-%COMP%] {\n  color: #ffd700;\n  font-size: 1.3rem;\n  margin-right: 6px;\n}\n.profile-warning-title[_ngcontent-%COMP%] {\n  font-weight: bold;\n  color: #b40606;\n  margin-right: 8px;\n}\n.profile-warning-desc[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 0.95rem;\n}\n/*# sourceMappingURL=profile.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Profile, [{
    type: Component,
    args: [{ selector: "app-profile", standalone: true, imports: [CommonModule], template: `<div *ngIf="open" class="profile-modal-overlay">\r
  <div class="profile-modal-dialog">\r
    <div class="profile-modal-header">\r
      <span class="profile-modal-title">Employee Profile</span>\r
      <button class="profile-close-btn" (click)="onClose()">&times;</button>\r
    </div>\r
    <div class="profile-modal-desc">Detailed information about the employee.</div>\r
    <div class="profile-main">\r
      <div class="profile-user-card">\r
        <div class="profile-avatar"></div>\r
        <div class="profile-user-info">\r
          <div class="profile-user-name">{{user?.name}}</div>\r
          <div class="profile-user-email">{{user?.emailId}}</div>\r
        </div>\r
        <div class="profile-status">\r
          <span>Status:</span>\r
          <span [ngClass]="{'active': user?.status === 'Active', 'inactive': user?.status !== 'Active'}">{{user?.status}}</span>\r
          <span class="profile-status-toggle">\r
            <input type="checkbox" [checked]="user?.status === 'Active'" disabled />\r
          </span>\r
        </div>\r
      </div>\r
      <div class="profile-section">\r
        <div class="profile-section-title">Job Information</div>\r
        <div class="profile-job-info-box">\r
          <div class="profile-job-row">\r
            <div><span class="profile-label">Employee ID</span><br>{{user?.userId}}</div>\r
            <div><span class="profile-label">Employment Type</span><br>{{user?.designation}}</div>\r
          </div>\r
          <div class="profile-job-row">\r
            <div><span class="profile-label">Department</span><br>{{user?.department}}</div>\r
            <div><span class="profile-label">Role</span><br>{{user?.role}}</div>\r
          </div>\r
          <div class="profile-job-row">\r
            <div><span class="profile-label">Joining Date</span><br>{{user?.joining_date}}</div>\r
          </div>\r
        </div>\r
      </div>\r
      <div class="profile-section">\r
        <div class="profile-section-title">Personal Information</div>\r
        <div class="profile-warning-box">\r
          <span class="profile-warning-icon">&#9888;</span>\r
          <span class="profile-warning-title">Incomplete Information</span>\r
          <div class="profile-warning-desc">Some personal details are missing. Click 'Edit' to update the profile.</div>\r
        </div>\r
      </div>\r
      <div class="profile-section">\r
        <div class="profile-section-title">Financial & Compliance</div>\r
        <div class="profile-warning-box">\r
          <span class="profile-warning-icon">&#9888;</span>\r
          <span class="profile-warning-title">Information Missing</span>\r
          <div class="profile-warning-desc">Some personal details are missing. Click 'Edit' to update the profile.</div>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/components/employee-management/profile/profile.css */\n.profile-modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.profile-modal-dialog {\n  background: #fff;\n  border-radius: 12px;\n  width: 420px;\n  max-width: 95vw;\n  max-height: 95vh;\n  overflow-y: auto;\n  box-shadow: 0 4px 32px rgba(0, 0, 0, 0.18);\n  padding: 0 0 24px 0;\n  position: relative;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n}\n.profile-modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 24px 24px 8px 24px;\n}\n.profile-modal-title {\n  font-size: 1.5rem;\n  font-weight: bold;\n  color: #FF0000;\n}\n.profile-close-btn {\n  background: none;\n  border: none;\n  font-size: 2rem;\n  cursor: pointer;\n  color: #888;\n}\n.profile-modal-desc {\n  color: #888;\n  margin-bottom: 16px;\n  padding: 0 24px;\n}\n.profile-main {\n  padding: 0 24px;\n}\n.profile-user-card {\n  display: flex;\n  align-items: center;\n  background: #fafbfc;\n  border-radius: 12px;\n  border: 1px solid #e5e7eb;\n  padding: 18px 18px 18px 18px;\n  margin-bottom: 18px;\n  gap: 18px;\n}\n.profile-avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #e0e0e0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.2rem;\n}\n.profile-user-info {\n  flex: 1;\n}\n.profile-user-name {\n  font-weight: bold;\n  font-size: 1.1rem;\n}\n.profile-user-email {\n  color: #888;\n  font-size: 0.95rem;\n}\n.profile-status {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n}\n.profile-status span {\n  font-size: 0.95rem;\n}\n.profile-status .active {\n  color: #008000;\n  font-weight: bold;\n}\n.profile-status .inactive {\n  color: #b40606;\n  font-weight: bold;\n}\n.profile-status-toggle input[type=checkbox] {\n  accent-color: #FF0000;\n  width: 32px;\n  height: 18px;\n}\n.profile-section {\n  margin-bottom: 18px;\n}\n.profile-section-title {\n  font-weight: bold;\n  font-size: 1.1rem;\n  margin-bottom: 8px;\n}\n.profile-job-info-box {\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  padding: 16px;\n  background: #fff;\n  margin-bottom: 8px;\n}\n.profile-job-row {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 8px;\n  gap: 24px;\n}\n.profile-label {\n  color: #888;\n  font-size: 0.95rem;\n}\n.profile-warning-box {\n  border: 2px solid #ffd700;\n  background: #fffbe6;\n  border-radius: 8px;\n  padding: 12px 16px;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 8px;\n}\n.profile-warning-icon {\n  color: #ffd700;\n  font-size: 1.3rem;\n  margin-right: 6px;\n}\n.profile-warning-title {\n  font-weight: bold;\n  color: #b40606;\n  margin-right: 8px;\n}\n.profile-warning-desc {\n  color: #888;\n  font-size: 0.95rem;\n}\n/*# sourceMappingURL=profile.css.map */\n"] }]
  }], null, { open: [{
    type: Input
  }], close: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Profile, { className: "Profile", filePath: "src/components/employee-management/profile/profile.ts", lineNumber: 11 });
})();
export {
  Profile
};
//# sourceMappingURL=chunk-RMLPZH2R.js.map
