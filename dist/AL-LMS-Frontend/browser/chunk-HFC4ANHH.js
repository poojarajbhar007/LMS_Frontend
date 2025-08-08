import {
  EmployeeManagement
} from "./chunk-2VYZHBJR.js";
import {
  FetchResource
} from "./chunk-3K47ZHXT.js";
import {
  ToastrService
} from "./chunk-YZKQBCFX.js";
import {
  FormBuilder,
  FormGroupDirective,
  NgControlStatusGroup,
  ReactiveFormsModule,
  ɵNgNoValidate
} from "./chunk-VPLOUCWB.js";
import {
  CommonModule,
  NgIf
} from "./chunk-WFZDCTH6.js";
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  __spreadProps,
  __spreadValues,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-B4KHZMIM.js";

// src/components/employee-management/profile/profile.ts
function Profile_div_0_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "i", 32);
    \u0275\u0275elementContainerEnd();
  }
}
function Profile_div_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275elementStart(2, "div", 34)(3, "span", 35);
    \u0275\u0275text(4, "Incomplete Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 36);
    \u0275\u0275text(6, "Some personal details are missing. Click 'Edit' to update the profile.");
    \u0275\u0275elementEnd()()();
  }
}
function Profile_div_0_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 37)(2, "div")(3, "div")(4, "label", 38);
    \u0275\u0275text(5, "Phone Number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div")(10, "div")(11, "label", 38);
    \u0275\u0275text(12, "Date of Birth");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "p");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div")(17, "div")(18, "label", 38);
    \u0275\u0275text(19, "Gender");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div")(21, "p");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 39)(24, "div")(25, "div")(26, "label", 38);
    \u0275\u0275text(27, "Blood Group");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div")(29, "p");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div")(32, "div")(33, "label", 38);
    \u0275\u0275text(34, "Address");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div")(36, "p");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div")(39, "div")(40, "label", 38);
    \u0275\u0275text(41, "Work Location");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div")(43, "p");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.phone_number);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.dob);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.gender);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.bloodgroup);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.address);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.work_location);
  }
}
function Profile_div_0_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275elementStart(2, "div", 34)(3, "span", 35);
    \u0275\u0275text(4, "Information Missing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 36);
    \u0275\u0275text(6, "Some Financial details are missing. Click 'Edit' to update the profile.");
    \u0275\u0275elementEnd()()();
  }
}
function Profile_div_0_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 37)(2, "div")(3, "div")(4, "label", 38);
    \u0275\u0275text(5, "Aadhar Number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div")(10, "div")(11, "label", 38);
    \u0275\u0275text(12, "Account Holder Name");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "p");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div")(17, "div")(18, "label", 38);
    \u0275\u0275text(19, "Bank Name");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div")(21, "p");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 39)(24, "div")(25, "div")(26, "label", 38);
    \u0275\u0275text(27, "PAN Number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div")(29, "p");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div")(32, "div")(33, "label", 38);
    \u0275\u0275text(34, "Account Number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div")(36, "p");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div")(39, "div")(40, "label", 38);
    \u0275\u0275text(41, "IFSC Code");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div")(43, "p");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.financials.aadhaar_number);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.financials.account_holder_name);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.financials.bank_name);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.financials.pan_number);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.financials.account_number);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.financials.ifsc_code);
  }
}
function Profile_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "form", 3)(2, "div", 4)(3, "div", 5)(4, "span", 6);
    \u0275\u0275text(5, "Employee Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 7);
    \u0275\u0275listener("click", function Profile_div_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 8);
    \u0275\u0275text(9, "Detailed information about the employee.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 9)(11, "div", 10)(12, "div", 11);
    \u0275\u0275element(13, "div", 12);
    \u0275\u0275elementStart(14, "div", 13)(15, "div", 14);
    \u0275\u0275text(16);
    \u0275\u0275template(17, Profile_div_0_ng_container_17_Template, 2, 0, "ng-container", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 16);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 17)(21, "span", 18);
    \u0275\u0275text(22, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 19)(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 20);
    \u0275\u0275listener("click", function Profile_div_0_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleStatus());
    });
    \u0275\u0275element(27, "span", 21);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "div", 22)(29, "div", 23);
    \u0275\u0275text(30, "Job Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 24)(32, "div", 25)(33, "div")(34, "span", 26);
    \u0275\u0275text(35, "Employee ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "br");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div")(39, "span", 26);
    \u0275\u0275text(40, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275element(41, "br");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 25)(44, "div")(45, "span", 26);
    \u0275\u0275text(46, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "br");
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div")(50, "span", 26);
    \u0275\u0275text(51, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275element(52, "br");
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 25)(55, "div")(56, "span", 26);
    \u0275\u0275text(57, "Joining Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(58, "br");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(60, "div", 22)(61, "div", 23);
    \u0275\u0275text(62, "Personal Information");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(63, Profile_div_0_Conditional_63_Template, 7, 0, "div", 27)(64, Profile_div_0_Conditional_64_Template, 45, 6, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 22)(66, "div", 23);
    \u0275\u0275text(67, "Financial & Compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(68, Profile_div_0_Conditional_68_Template, 7, 0, "div", 27)(69, Profile_div_0_Conditional_69_Template, 45, 6, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "div", 29)(71, "button", 30);
    \u0275\u0275listener("click", function Profile_div_0_Template_button_click_71_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r1.openEditEmployee());
    });
    \u0275\u0275text(72, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "button", 31);
    \u0275\u0275listener("click", function Profile_div_0_Template_button_click_73_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeleteConfirm());
    });
    \u0275\u0275text(74, "Delete");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.profileForm);
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate1(" ", ctx_r1.profileForm.value.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.profileForm.value.email_verified_at);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.email);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("status-active", ctx_r1.profileForm.value.status.toLowerCase() === "active")("status-inactive", ctx_r1.profileForm.value.status.toLowerCase() !== "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.profileForm.value.status.charAt(0).toUpperCase() + ctx_r1.profileForm.value.status.slice(1).toLowerCase(), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.profileForm.value.status.toLowerCase() === "active");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.employee_id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.type);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.department);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.designation);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.joining_date);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx_r1.IsPersonalInfoCompleted ? 63 : 64);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(!ctx_r1.IsFinancialsCompleted ? 68 : 69);
  }
}
function Profile_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "div", 42);
    \u0275\u0275element(3, "i", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 44);
    \u0275\u0275text(5, "Are you sure?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 45);
    \u0275\u0275text(7, " This action cannot be undone. This will permanently delete the employee profile for ");
    \u0275\u0275elementStart(8, "span", 46);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 47)(12, "button", 48);
    \u0275\u0275listener("click", function Profile_div_1_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeleteConfirm());
    });
    \u0275\u0275text(13, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 49);
    \u0275\u0275listener("click", function Profile_div_1_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDelete());
    });
    \u0275\u0275text(15, "Yes");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.profileForm.value.name);
  }
}
var Profile = class _Profile {
  fb;
  cdr;
  employeeService;
  toastr;
  fetchResource;
  open = false;
  employeeData = null;
  close = new EventEmitter();
  editEmployee = new EventEmitter();
  deleteEmployee = new EventEmitter();
  employeeChanged = new EventEmitter();
  showDeleteConfirm = false;
  user = null;
  profileForm;
  financials = null;
  IsPersonalInfoCompleted = false;
  IsFinancialsCompleted = false;
  constructor(fb, cdr, employeeService, toastr, fetchResource) {
    this.fb = fb;
    this.cdr = cdr;
    this.employeeService = employeeService;
    this.toastr = toastr;
    this.fetchResource = fetchResource;
    this.profileForm = this.fb.group({
      id: [""],
      name: [""],
      email: [""],
      google_id: [""],
      email_verified_at: [""],
      employee_id: [""],
      status: ["Inactive"],
      designation: [""],
      department: [""],
      type: [""],
      joining_date: [""],
      phone_number: [""],
      dob: [""],
      gender: [""],
      bloodgroup: [""],
      address: [""],
      work_location: [""],
      assigning_manager: [""],
      created_at: [""],
      updated_at: [""]
    });
  }
  ngOnInit() {
    if (this.employeeData) {
      this.profileForm.patchValue(this.employeeData);
    }
  }
  ngOnChanges(changes) {
    if (changes["employeeData"]?.currentValue) {
      this.handleEmployeeData();
    }
  }
  async handleEmployeeData() {
    const data = __spreadValues({}, this.employeeData);
    ["email_verified_at", "joining_date", "dob", "created_at", "updated_at"].forEach((field) => {
      if (data[field]) {
        data[field] = data[field].slice(0, 10);
      }
    });
    this.profileForm.patchValue(data);
    if (data.phone_number && data.dob && data.bloodgroup && data.address && data.work_location && data.gender) {
      this.IsPersonalInfoCompleted = true;
    }
    this.cdr.detectChanges();
    try {
      const financialsResponse = await this.fetchResource.fetch(this.employeeService.getFinancials(this.employeeData?.id || ""));
      if (financialsResponse && financialsResponse.data) {
        this.financials = financialsResponse.data;
        if (this.financials.aadhaar_number !== null && this.financials.pan_number !== null && this.financials.account_holder_name !== null && this.financials.bank_name !== null && this.financials.account_number !== null && this.financials.ifsc_code !== null) {
          this.IsFinancialsCompleted = true;
        } else {
          this.IsFinancialsCompleted = false;
        }
        this.cdr.detectChanges();
      }
    } catch (err) {
      console.error("Failed to fetch financials", err);
    }
  }
  onClose() {
    this.close.emit();
  }
  async toggleStatus() {
    const current = this.profileForm.value.status;
    try {
      let status;
      if (this.profileForm.value.status === "active") {
        status = 0;
      } else if (this.profileForm.value.status === "inactive") {
        status = 1;
      } else {
        throw new Error("Invalid employee status value");
      }
      const result = await this.fetchResource.fetch(this.employeeService.updateEmployeeStatus(this.profileForm.value.id, status));
      if (result && result.data) {
        this.toastr.success(`Employee status updated to ${this.profileForm.value.status}`, "Success");
        this.cdr.detectChanges();
        this.employeeChanged.emit();
        this.close.emit();
      } else {
        this.toastr.error("Failed to update employee status", "Error");
      }
    } catch (error) {
      this.toastr.error(this.fetchResource.error()?.message || "Failed to update employee status", "Error");
      this.profileForm.patchValue({ status: current });
    }
  }
  async openEditEmployee() {
    const value = this.profileForm.value;
    try {
      const financials = await this.fetchResource.fetch(this.employeeService.getFinancials(value.id));
      const data = financials.data;
      this.editEmployee.emit(__spreadProps(__spreadValues({}, value), { data }));
    } catch (error) {
      this.editEmployee.emit(value);
    }
  }
  openDeleteConfirm() {
    this.showDeleteConfirm = true;
  }
  closeDeleteConfirm() {
    this.showDeleteConfirm = false;
  }
  async confirmDelete() {
    this.showDeleteConfirm = false;
    try {
      await this.employeeService.deleteEmployee(this.employeeData.id).toPromise();
      this.toastr.success("Employee deleted successfully", "Success");
      this.deleteEmployee.emit();
      this.close.emit();
    } catch (error) {
      this.toastr.error(error?.message || "Failed to delete employee", "Error");
    }
  }
  static \u0275fac = function Profile_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Profile)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(EmployeeManagement), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(FetchResource));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Profile, selectors: [["app-profile"]], inputs: { open: "open", employeeData: "employeeData" }, outputs: { close: "close", editEmployee: "editEmployee", deleteEmployee: "deleteEmployee", employeeChanged: "employeeChanged" }, features: [\u0275\u0275NgOnChangesFeature], decls: 2, vars: 2, consts: [["class", "profile-modal-overlay", 4, "ngIf"], ["class", "delete-confirm-overlay", 4, "ngIf"], [1, "profile-modal-overlay"], [3, "formGroup"], [1, "profile-modal-dialog"], [1, "profile-modal-header"], [1, "profile-modal-title"], [1, "profile-close-btn", 3, "click"], [1, "profile-modal-desc"], [1, "profile-scrollable-content"], [1, "profile-main"], [1, "profile-user-card"], [1, "profile-avatar"], [1, "profile-user-info"], [1, "flex", "items-center", "gap-1", "font-bold", "text-base"], [4, "ngIf"], [1, "text-gray-500", "text-sm"], [1, "profile-status"], [1, "pr-[57%]"], [1, "profile-status-row"], ["type", "button", 1, "custom-switch", 3, "click"], [1, "switch-knob"], [1, "profile-section"], [1, "profile-section-title"], [1, "profile-job-info-box"], [1, "profile-job-row"], [1, "profile-label"], [1, "profile-warning-box"], [1, "personalInfo", "flex", "gap-1"], [1, "profile-footer", "flex", "justify-end", "gap-4", "pb-4"], [1, "px-6", "py-2", "border", "border-gray-300", "rounded", "bg-white", "text-black", "font-semibold", "hover:bg-gray-100", "transition", 3, "click"], [1, "px-6", "py-2", "rounded", "bg-red-500", "text-white", "font-semibold", "hover:bg-red-600", "transition", 3, "click"], [1, "fas", "fa-check-circle", "text-yellow-400", "text-xs"], [1, "fas", "fa-exclamation-circle", "profile-warning-icon"], [1, "profile-warning-content"], [1, "profile-warning-title"], [1, "profile-warning-desc"], [1, "column-1", "w-1/2"], [1, "label-name", "font-medium"], [1, "column-2", "w-1/2"], [1, "delete-confirm-overlay"], [1, "delete-confirm-dialog"], [1, "delete-confirm-icon"], [1, "fas", "fa-trash-alt"], [1, "delete-confirm-title"], [1, "delete-confirm-desc"], [1, "font-bold"], [1, "delete-confirm-actions"], [1, "delete-cancel-btn", 3, "click"], [1, "delete-confirm-btn", 3, "click"]], template: function Profile_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, Profile_div_0_Template, 75, 18, "div", 0)(1, Profile_div_1_Template, 16, 1, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.open);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDeleteConfirm);
    }
  }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatusGroup, FormGroupDirective], styles: ["\n\n.profile-modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: flex-start;\n  justify-content: flex-end;\n}\n.profile-modal-dialog[_ngcontent-%COMP%] {\n  background: var(--THEME_COLOR_WHITE);\n  width: 40%;\n  height: 100vh;\n  overflow-y: auto;\n  position: absolute;\n  top: 0;\n  right: 0;\n  display: flex;\n  flex-direction: column;\n  padding-left: 1%;\n  padding-right: 1%;\n}\n.profile-modal-dialog[_ngcontent-%COMP%]::-webkit-scrollbar {\n  background: transparent;\n}\n.profile-modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  padding-top: 1%;\n  padding-left: 4%;\n  padding-right: 4%;\n}\n.profile-modal-title[_ngcontent-%COMP%] {\n  font-size: 3.4vh;\n  font-weight: 500;\n  color: var(--THEME_COLOR_RED);\n}\n.profile-close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 2rem;\n  cursor: pointer;\n  color: #888;\n}\n.profile-modal-desc[_ngcontent-%COMP%] {\n  font-size: 2.2vh;\n  font-weight: 400;\n  color: var(--TEXT_COLOR_GRAY);\n  margin-bottom: 3%;\n  padding: 0 4%;\n}\n.profile-main[_ngcontent-%COMP%] {\n  padding-bottom: 10%;\n  padding-top: 5%;\n  padding-left: 4%;\n  padding-right: 4%;\n}\n.profile-user-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border-radius: 12px;\n  border: 1px solid #e5e7eb;\n  padding: 5%;\n  margin-bottom: 18px;\n  gap: 3%;\n}\n.profile-avatar[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #e0e0e0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.2rem;\n}\n.profile-user-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.profile-user-name[_ngcontent-%COMP%] {\n  font-weight: bold;\n  font-size: 1.1rem;\n}\n.profile-user-email[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 0.95rem;\n}\n.profile-status[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n}\n.profile-status[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n.profile-status[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  color: #008000;\n  font-weight: bold;\n}\n.profile-status[_ngcontent-%COMP%]   .inactive[_ngcontent-%COMP%] {\n  color: #b40606;\n  font-weight: bold;\n}\n.profile-status-toggle[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: #FF0000;\n  width: 32px;\n  height: 18px;\n}\n.profile-section[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.profile-section-title[_ngcontent-%COMP%] {\n  font-weight: bold;\n  font-size: 1.1rem;\n  margin-bottom: 8px;\n}\n.profile-job-info-box[_ngcontent-%COMP%] {\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  padding: 16px;\n  background: #fff;\n  margin-bottom: 8px;\n}\n.profile-job-row[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 8px;\n  column-gap: 40%;\n}\n.profile-label[_ngcontent-%COMP%] {\n  color: var(--TEXT_COLOR_GRAY);\n  font-weight: 400;\n  font-size: 2.2vh;\n}\n.profile-warning-box[_ngcontent-%COMP%] {\n  border: 1.5px solid #ffd700;\n  background: none;\n  border-radius: 16px;\n  padding: 2% 5%;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  margin-bottom: 3%;\n  flex-direction: row;\n}\n.profile-warning-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.profile-warning-icon[_ngcontent-%COMP%] {\n  color: #CA8A04;\n  font-size: 1.5rem;\n  margin-right: 10px;\n  margin-top: 1%;\n  padding: 1%;\n}\n.profile-warning-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #CA8A04;\n  margin-right: 0;\n  font-size: 1rem;\n  display: block;\n}\n.profile-warning-desc[_ngcontent-%COMP%] {\n  color: #CA8A04;\n  font-size: 80%;\n  margin-top: 0;\n}\n.profile-scrollable-content[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  overflow-y: auto;\n  max-height: calc(100vh - 80px);\n  scrollbar-width: none;\n}\n.profile-scrollable-content[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 0px;\n  background: transparent;\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  min-width: 70px;\n  padding: 4px 16px;\n  border-radius: 16px;\n  border: none;\n  background: #ccc;\n  color: #fff;\n  font-weight: bold;\n  cursor: pointer;\n  transition: background 0.3s, color 0.3s;\n}\n.toggle-btn.active[_ngcontent-%COMP%] {\n  background: #FF0000;\n  color: #fff;\n}\n.toggle-btn[_ngcontent-%COMP%]:not(.active) {\n  background: #888;\n  color: #fff;\n}\n.profile-status-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-top: -5px;\n}\n.status-active[_ngcontent-%COMP%] {\n  color: #008000;\n  font-size: 1.5rem;\n  font-weight: bold;\n}\n.status-inactive[_ngcontent-%COMP%] {\n  color: #b40606;\n  font-size: 1.5rem;\n  font-weight: bold;\n}\n.custom-switch[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 28px;\n  border: none;\n  border-radius: 14px;\n  background: #888;\n  position: relative;\n  cursor: pointer;\n  transition: background 0.3s;\n  padding: 0;\n  outline: none;\n  display: flex;\n  align-items: center;\n}\n.custom-switch.active[_ngcontent-%COMP%] {\n  background: #008000;\n}\n.switch-knob[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 4px;\n  top: 4px;\n  width: 20px;\n  height: 20px;\n  background: #fff;\n  border-radius: 50%;\n  transition: left 0.3s;\n}\n.custom-switch.active[_ngcontent-%COMP%]   .switch-knob[_ngcontent-%COMP%] {\n  left: 24px;\n}\n.profile-footer[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  width: 100%;\n  background: #fff;\n  padding: 16px 24px;\n  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);\n  display: flex;\n  justify-content: flex-end;\n  z-index: 10;\n}\n.profile-content[_ngcontent-%COMP%] {\n  padding-bottom: 80px;\n}\n.delete-confirm-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 2000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.delete-confirm-dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 20px;\n  box-shadow: 0 4px 32px rgba(0, 0, 0, 0.18);\n  padding: 40px 32px 32px 32px;\n  min-width: 350px;\n  width: 30%;\n  text-align: center;\n  position: relative;\n}\n.delete-confirm-icon[_ngcontent-%COMP%] {\n  background: #ffeaea;\n  border-radius: 50%;\n  width: 56px;\n  height: 56px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px auto;\n  font-size: 2rem;\n  color: #ff3333;\n}\n.delete-confirm-title[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: bold;\n  margin-bottom: 8px;\n}\n.delete-confirm-desc[_ngcontent-%COMP%] {\n  color: #7a7a7a;\n  font-size: 1rem;\n  margin-bottom: 24px;\n}\n.delete-confirm-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 16px;\n}\n.delete-cancel-btn[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #222;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  padding: 10px 28px;\n  font-weight: 500;\n  font-size: 1rem;\n  transition: background 0.2s, color 0.2s;\n}\n.delete-cancel-btn[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n.delete-confirm-btn[_ngcontent-%COMP%] {\n  background: #ff3333;\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  padding: 10px 28px;\n  font-weight: 600;\n  font-size: 1rem;\n  transition: background 0.2s;\n}\n.delete-confirm-btn[_ngcontent-%COMP%]:hover {\n  background: #d60000;\n}\n.delete-cancel-btn[_ngcontent-%COMP%], \n.delete-confirm-btn[_ngcontent-%COMP%] {\n  min-width: 120px;\n  height: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.personalInfo[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: var(--TEXT_COLOR_GRAY);\n}\n.personalInfo[_ngcontent-%COMP%] {\n  margin-bottom: 2%;\n  padding: 3%;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n}\n@media (min-width: 500px) and (max-width: 767.98px) {\n  .profile-modal-dialog[_ngcontent-%COMP%] {\n    width: 70%;\n  }\n  .profile-warning-icon[_ngcontent-%COMP%] {\n    padding: 2%;\n  }\n  .profile-warning-content[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  .profile-job-info-box[_ngcontent-%COMP%], \n   .personalInfo[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  .profile-main[_ngcontent-%COMP%] {\n    padding-bottom: 20%;\n  }\n}\n@media (min-width: 768px) and (max-width: 991.98px) {\n  .profile-modal-dialog[_ngcontent-%COMP%] {\n    width: 60%;\n  }\n  .profile-warning-icon[_ngcontent-%COMP%] {\n    padding: 2%;\n  }\n  .profile-warning-content[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  .profile-job-info-box[_ngcontent-%COMP%], \n   .personalInfo[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  .profile-main[_ngcontent-%COMP%] {\n    padding-bottom: 20%;\n  }\n}\n@media (min-width: 992px) and (max-width: 1185.98px) {\n  .profile-modal-dialog[_ngcontent-%COMP%] {\n    width: 50%;\n  }\n}\n/*# sourceMappingURL=profile.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Profile, [{
    type: Component,
    args: [{ selector: "app-profile", standalone: true, imports: [CommonModule, ReactiveFormsModule], template: `<div *ngIf="open" class="profile-modal-overlay">\r
  <form [formGroup]="profileForm">\r
    <div class="profile-modal-dialog">\r
      <div class="profile-modal-header">\r
        <span class="profile-modal-title">Employee Profile</span>\r
        <button class="profile-close-btn" (click)="onClose()">&times;</button>\r
      </div>\r
      <div class="profile-modal-desc">Detailed information about the employee.</div>\r
      <div class="profile-scrollable-content">\r
        <div class="profile-main">\r
          <div class="profile-user-card">\r
            <div class="profile-avatar"></div>\r
            <div class="profile-user-info">\r
              <div class="flex items-center gap-1 font-bold text-base">\r
                {{ profileForm.value.name }}\r
                <ng-container *ngIf="profileForm.value.email_verified_at">\r
                  <i class="fas fa-check-circle text-yellow-400 text-xs"></i>\r
                </ng-container>\r
              </div>\r
              <div class="text-gray-500 text-sm">{{ profileForm.value.email }}</div>\r
            </div>\r
            <div class="profile-status">\r
              <span class="pr-[57%]">Status:</span>\r
              <div class="profile-status-row">\r
                <span [class.status-active]="profileForm.value.status.toLowerCase() === 'active'" [class.status-inactive]="profileForm.value.status.toLowerCase() !== 'active'">\r
                  {{ profileForm.value.status.charAt(0).toUpperCase() + profileForm.value.status.slice(1).toLowerCase() }}\r
                </span>\r
                <button type="button" class="custom-switch" [class.active]="profileForm.value.status.toLowerCase() === 'active'" (click)="toggleStatus()">\r
                  <span class="switch-knob"></span>\r
                </button>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="profile-section">\r
            <div class="profile-section-title">Job Information</div>\r
            <div class="profile-job-info-box">\r
              <div class="profile-job-row">\r
                <div><span class="profile-label">Employee ID</span><br>{{profileForm.value.employee_id}}</div>\r
                <div><span class="profile-label">Employment Type</span><br>{{profileForm.value.type}}</div>\r
              </div>\r
              <div class="profile-job-row">\r
                <div><span class="profile-label">Department</span><br>{{profileForm.value.department}}</div>\r
                <div><span class="profile-label">Role</span><br>{{profileForm.value.designation}}</div>\r
              </div>\r
              <div class="profile-job-row">\r
                <div><span class="profile-label">Joining Date</span><br>{{profileForm.value.joining_date}}</div>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="profile-section">\r
            <div class="profile-section-title">Personal Information</div>\r
            @if(!IsPersonalInfoCompleted){\r
              <div class="profile-warning-box">\r
              <i class="fas fa-exclamation-circle profile-warning-icon"></i>\r
              <div class="profile-warning-content">\r
                <span class="profile-warning-title">Incomplete Information</span>\r
                <div class="profile-warning-desc">Some personal details are missing. Click 'Edit' to update the profile.</div>\r
              </div>\r
            </div>\r
            }\r
            @else{\r
              <div class="personalInfo flex gap-1">\r
                <div class="column-1 w-1/2">\r
                  <div>\r
                    <div><label class="label-name font-medium">Phone Number</label></div>\r
                    <div><p>{{profileForm.value.phone_number}}</p></div>\r
                  </div>\r
                  <div>\r
                    <div><label class="label-name font-medium">Date of Birth</label></div>\r
                    <div><p>{{profileForm.value.dob}}</p></div>\r
                  </div>\r
                  <div>\r
                    <div><label class="label-name font-medium">Gender</label></div>\r
                    <div><p>{{profileForm.value.gender}}</p></div>\r
                  </div>\r
                </div>\r
\r
                <div class="column-2 w-1/2">\r
                  <div >\r
                    <div><label class="label-name font-medium">Blood Group</label></div>\r
                    <div><p>{{profileForm.value.bloodgroup}}</p></div>\r
                  </div>\r
                  <div >\r
                    <div><label class="label-name font-medium">Address</label></div>\r
                    <div><p>{{profileForm.value.address}}</p></div>\r
                  </div>\r
                  <div>\r
                    <div><label class="label-name font-medium">Work Location</label></div>\r
                    <div><p>{{profileForm.value.work_location}}</p></div>\r
                  </div>\r
                </div>\r
              </div>\r
            }\r
          </div>\r
          <div class="profile-section">\r
            <div class="profile-section-title">Financial & Compliance</div>\r
            @if(!IsFinancialsCompleted){\r
              <div class="profile-warning-box">\r
              <i class="fas fa-exclamation-circle profile-warning-icon"></i>\r
              <div class="profile-warning-content">\r
                <span class="profile-warning-title">Information Missing</span>\r
                <div class="profile-warning-desc">Some Financial details are missing. Click 'Edit' to update the profile.</div>\r
              </div>\r
            </div>\r
            }\r
            @else{\r
              <div class="personalInfo flex gap-1">\r
                <div class="column-1 w-1/2">\r
                  <div>\r
                    <div><label class="label-name font-medium">Aadhar Number</label></div>\r
                    <div><p>{{financials.aadhaar_number}}</p></div>\r
                  </div>\r
                  <div>\r
                    <div><label class="label-name font-medium">Account Holder Name</label></div>\r
                    <div><p>{{financials.account_holder_name}}</p></div>\r
                  </div>\r
                  <div>\r
                    <div><label class="label-name font-medium">Bank Name</label></div>\r
                    <div><p>{{financials.bank_name}}</p></div>\r
                  </div>\r
                </div>\r
\r
                <div class="column-2 w-1/2">\r
                  <div >\r
                    <div><label class="label-name font-medium">PAN Number</label></div>\r
                    <div><p>{{financials.pan_number}}</p></div>\r
                  </div>\r
                  <div >\r
                    <div><label class="label-name font-medium">Account Number</label></div>\r
                    <div><p>{{financials.account_number}}</p></div>\r
                  </div>\r
                  <div>\r
                    <div><label class="label-name font-medium">IFSC Code</label></div>\r
                    <div><p>{{financials.ifsc_code}}</p></div>\r
                  </div>\r
                </div>\r
              </div>\r
            }\r
            \r
          </div>\r
          <div class="profile-footer flex justify-end gap-4 pb-4">\r
            <button class="px-6 py-2 border border-gray-300 rounded bg-white text-black font-semibold hover:bg-gray-100 transition" (click)="$event.stopPropagation(); openEditEmployee()">Edit</button>\r
            <button class="px-6 py-2 rounded bg-red-500 text-white font-semibold hover:bg-red-600 transition" (click)="openDeleteConfirm()">Delete</button>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  </form>\r
</div>\r
\r
<div *ngIf="showDeleteConfirm" class="delete-confirm-overlay">\r
  <div class="delete-confirm-dialog">\r
    <div class="delete-confirm-icon">\r
      <i class="fas fa-trash-alt"></i>\r
    </div>\r
    <div class="delete-confirm-title">Are you sure?</div>\r
    <div class="delete-confirm-desc">\r
      This action cannot be undone. This will permanently delete the employee profile for <span class="font-bold">{{ profileForm.value.name }}</span>.\r
    </div>\r
    <div class="delete-confirm-actions">\r
      <button class="delete-cancel-btn" (click)="closeDeleteConfirm()">Cancel</button>\r
      <button class="delete-confirm-btn" (click)="confirmDelete()">Yes</button>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/components/employee-management/profile/profile.css */\n.profile-modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: flex-start;\n  justify-content: flex-end;\n}\n.profile-modal-dialog {\n  background: var(--THEME_COLOR_WHITE);\n  width: 40%;\n  height: 100vh;\n  overflow-y: auto;\n  position: absolute;\n  top: 0;\n  right: 0;\n  display: flex;\n  flex-direction: column;\n  padding-left: 1%;\n  padding-right: 1%;\n}\n.profile-modal-dialog::-webkit-scrollbar {\n  background: transparent;\n}\n.profile-modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  padding-top: 1%;\n  padding-left: 4%;\n  padding-right: 4%;\n}\n.profile-modal-title {\n  font-size: 3.4vh;\n  font-weight: 500;\n  color: var(--THEME_COLOR_RED);\n}\n.profile-close-btn {\n  background: none;\n  border: none;\n  font-size: 2rem;\n  cursor: pointer;\n  color: #888;\n}\n.profile-modal-desc {\n  font-size: 2.2vh;\n  font-weight: 400;\n  color: var(--TEXT_COLOR_GRAY);\n  margin-bottom: 3%;\n  padding: 0 4%;\n}\n.profile-main {\n  padding-bottom: 10%;\n  padding-top: 5%;\n  padding-left: 4%;\n  padding-right: 4%;\n}\n.profile-user-card {\n  display: flex;\n  align-items: center;\n  border-radius: 12px;\n  border: 1px solid #e5e7eb;\n  padding: 5%;\n  margin-bottom: 18px;\n  gap: 3%;\n}\n.profile-avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #e0e0e0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.2rem;\n}\n.profile-user-info {\n  flex: 1;\n}\n.profile-user-name {\n  font-weight: bold;\n  font-size: 1.1rem;\n}\n.profile-user-email {\n  color: #888;\n  font-size: 0.95rem;\n}\n.profile-status {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n}\n.profile-status span {\n  font-size: 0.95rem;\n}\n.profile-status .active {\n  color: #008000;\n  font-weight: bold;\n}\n.profile-status .inactive {\n  color: #b40606;\n  font-weight: bold;\n}\n.profile-status-toggle input[type=checkbox] {\n  accent-color: #FF0000;\n  width: 32px;\n  height: 18px;\n}\n.profile-section {\n  margin-bottom: 18px;\n}\n.profile-section-title {\n  font-weight: bold;\n  font-size: 1.1rem;\n  margin-bottom: 8px;\n}\n.profile-job-info-box {\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  padding: 16px;\n  background: #fff;\n  margin-bottom: 8px;\n}\n.profile-job-row {\n  display: flex;\n  margin-bottom: 8px;\n  column-gap: 40%;\n}\n.profile-label {\n  color: var(--TEXT_COLOR_GRAY);\n  font-weight: 400;\n  font-size: 2.2vh;\n}\n.profile-warning-box {\n  border: 1.5px solid #ffd700;\n  background: none;\n  border-radius: 16px;\n  padding: 2% 5%;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  margin-bottom: 3%;\n  flex-direction: row;\n}\n.profile-warning-content {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.profile-warning-icon {\n  color: #CA8A04;\n  font-size: 1.5rem;\n  margin-right: 10px;\n  margin-top: 1%;\n  padding: 1%;\n}\n.profile-warning-title {\n  font-weight: 600;\n  color: #CA8A04;\n  margin-right: 0;\n  font-size: 1rem;\n  display: block;\n}\n.profile-warning-desc {\n  color: #CA8A04;\n  font-size: 80%;\n  margin-top: 0;\n}\n.profile-scrollable-content {\n  flex: 1 1 auto;\n  overflow-y: auto;\n  max-height: calc(100vh - 80px);\n  scrollbar-width: none;\n}\n.profile-scrollable-content::-webkit-scrollbar {\n  width: 0px;\n  background: transparent;\n}\n.toggle-btn {\n  min-width: 70px;\n  padding: 4px 16px;\n  border-radius: 16px;\n  border: none;\n  background: #ccc;\n  color: #fff;\n  font-weight: bold;\n  cursor: pointer;\n  transition: background 0.3s, color 0.3s;\n}\n.toggle-btn.active {\n  background: #FF0000;\n  color: #fff;\n}\n.toggle-btn:not(.active) {\n  background: #888;\n  color: #fff;\n}\n.profile-status-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-top: -5px;\n}\n.status-active {\n  color: #008000;\n  font-size: 1.5rem;\n  font-weight: bold;\n}\n.status-inactive {\n  color: #b40606;\n  font-size: 1.5rem;\n  font-weight: bold;\n}\n.custom-switch {\n  width: 48px;\n  height: 28px;\n  border: none;\n  border-radius: 14px;\n  background: #888;\n  position: relative;\n  cursor: pointer;\n  transition: background 0.3s;\n  padding: 0;\n  outline: none;\n  display: flex;\n  align-items: center;\n}\n.custom-switch.active {\n  background: #008000;\n}\n.switch-knob {\n  position: absolute;\n  left: 4px;\n  top: 4px;\n  width: 20px;\n  height: 20px;\n  background: #fff;\n  border-radius: 50%;\n  transition: left 0.3s;\n}\n.custom-switch.active .switch-knob {\n  left: 24px;\n}\n.profile-footer {\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  width: 100%;\n  background: #fff;\n  padding: 16px 24px;\n  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);\n  display: flex;\n  justify-content: flex-end;\n  z-index: 10;\n}\n.profile-content {\n  padding-bottom: 80px;\n}\n.delete-confirm-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 2000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.delete-confirm-dialog {\n  background: #fff;\n  border-radius: 20px;\n  box-shadow: 0 4px 32px rgba(0, 0, 0, 0.18);\n  padding: 40px 32px 32px 32px;\n  min-width: 350px;\n  width: 30%;\n  text-align: center;\n  position: relative;\n}\n.delete-confirm-icon {\n  background: #ffeaea;\n  border-radius: 50%;\n  width: 56px;\n  height: 56px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px auto;\n  font-size: 2rem;\n  color: #ff3333;\n}\n.delete-confirm-title {\n  font-size: 1.4rem;\n  font-weight: bold;\n  margin-bottom: 8px;\n}\n.delete-confirm-desc {\n  color: #7a7a7a;\n  font-size: 1rem;\n  margin-bottom: 24px;\n}\n.delete-confirm-actions {\n  display: flex;\n  justify-content: center;\n  gap: 16px;\n}\n.delete-cancel-btn {\n  background: #fff;\n  color: #222;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  padding: 10px 28px;\n  font-weight: 500;\n  font-size: 1rem;\n  transition: background 0.2s, color 0.2s;\n}\n.delete-cancel-btn:hover {\n  background: #f3f4f6;\n}\n.delete-confirm-btn {\n  background: #ff3333;\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  padding: 10px 28px;\n  font-weight: 600;\n  font-size: 1rem;\n  transition: background 0.2s;\n}\n.delete-confirm-btn:hover {\n  background: #d60000;\n}\n.delete-cancel-btn,\n.delete-confirm-btn {\n  min-width: 120px;\n  height: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.personalInfo label {\n  color: var(--TEXT_COLOR_GRAY);\n}\n.personalInfo {\n  margin-bottom: 2%;\n  padding: 3%;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n}\n@media (min-width: 500px) and (max-width: 767.98px) {\n  .profile-modal-dialog {\n    width: 70%;\n  }\n  .profile-warning-icon {\n    padding: 2%;\n  }\n  .profile-warning-content {\n    font-size: small;\n  }\n  .profile-job-info-box,\n  .personalInfo {\n    font-size: small;\n  }\n  .profile-main {\n    padding-bottom: 20%;\n  }\n}\n@media (min-width: 768px) and (max-width: 991.98px) {\n  .profile-modal-dialog {\n    width: 60%;\n  }\n  .profile-warning-icon {\n    padding: 2%;\n  }\n  .profile-warning-content {\n    font-size: small;\n  }\n  .profile-job-info-box,\n  .personalInfo {\n    font-size: small;\n  }\n  .profile-main {\n    padding-bottom: 20%;\n  }\n}\n@media (min-width: 992px) and (max-width: 1185.98px) {\n  .profile-modal-dialog {\n    width: 50%;\n  }\n}\n/*# sourceMappingURL=profile.css.map */\n"] }]
  }], () => [{ type: FormBuilder }, { type: ChangeDetectorRef }, { type: EmployeeManagement }, { type: ToastrService }, { type: FetchResource }], { open: [{
    type: Input
  }], employeeData: [{
    type: Input
  }], close: [{
    type: Output
  }], editEmployee: [{
    type: Output
  }], deleteEmployee: [{
    type: Output
  }], employeeChanged: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Profile, { className: "Profile", filePath: "src/components/employee-management/profile/profile.ts", lineNumber: 15 });
})();

export {
  Profile
};
//# sourceMappingURL=chunk-HFC4ANHH.js.map
