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
} from "./chunk-LMXYV5P5.js";
import {
  EmployeeManagement
} from "./chunk-NZXUE7NI.js";
import {
  FetchResource
} from "./chunk-5PCAZVLB.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-G2WBTRTS.js";
import {
  Router
} from "./chunk-KULC5E4C.js";
import {
  ToastrService
} from "./chunk-6W7XB6RC.js";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-SLMQWO3C.js";
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  __spreadValues,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-KVOD6I4T.js";

// src/components/employee-management/add-employee/add-employee.ts
var _c0 = (a0) => ({ "placeholder": a0 });
function AddEmployee_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "div", 28)(3, "div", 29);
    \u0275\u0275element(4, "img", 30);
    \u0275\u0275elementStart(5, "label", 31);
    \u0275\u0275element(6, "input", 32);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(7, "div", 33)(8, "div", 34)(9, "label", 35);
    \u0275\u0275text(10, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 36);
    \u0275\u0275listener("blur", function AddEmployee_div_25_Template_input_blur_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNameBlur());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 34)(13, "label", 35);
    \u0275\u0275text(14, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 37);
    \u0275\u0275listener("blur", function AddEmployee_div_25_Template_input_blur_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onEmailBlur());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 33)(17, "div", 34)(18, "label", 35);
    \u0275\u0275text(19, "Department/Team");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "input", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 34)(22, "label", 35);
    \u0275\u0275text(23, "Designation/Job Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 33)(26, "div", 40)(27, "label", 35);
    \u0275\u0275text(28, "Date of Joining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-form-field", 41);
    \u0275\u0275element(30, "input", 42)(31, "mat-datepicker-toggle", 43)(32, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 44)(35, "label", 35);
    \u0275\u0275text(36, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "select", 45)(38, "option", 46);
    \u0275\u0275text(39, "Select type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "option");
    \u0275\u0275text(41, "Full-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "option");
    \u0275\u0275text(43, "Part-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "option");
    \u0275\u0275text(45, "Contract");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "option");
    \u0275\u0275text(47, "Intern");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(48, "div", 33)(49, "div", 47)(50, "label", 35);
    \u0275\u0275text(51, "Assigning Manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "select", 48)(53, "option", 46);
    \u0275\u0275text(54, "Select a manager");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "div", 49)(56, "h5");
    \u0275\u0275text(57, "Personal Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 50)(59, "div", 51)(60, "label", 35);
    \u0275\u0275text(61, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "input", 52);
    \u0275\u0275listener("blur", function AddEmployee_div_25_Template_input_blur_62_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPhoneNumberBlur());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 53)(64, "label", 35);
    \u0275\u0275text(65, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "mat-form-field", 41);
    \u0275\u0275element(67, "input", 54)(68, "mat-datepicker-toggle", 43)(69, "mat-datepicker", null, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(71, "div", 33)(72, "div", 44)(73, "label", 35);
    \u0275\u0275text(74, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "select", 55)(76, "option", 46);
    \u0275\u0275text(77, "Select gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "option");
    \u0275\u0275text(79, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "option");
    \u0275\u0275text(81, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "option");
    \u0275\u0275text(83, "Other");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(84, "div", 44)(85, "label", 35);
    \u0275\u0275text(86, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "select", 56)(88, "option", 46);
    \u0275\u0275text(89, "Select blood group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "option");
    \u0275\u0275text(91, "A+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "option");
    \u0275\u0275text(93, "A-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "option");
    \u0275\u0275text(95, "B+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "option");
    \u0275\u0275text(97, "B-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "option");
    \u0275\u0275text(99, "AB+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "option");
    \u0275\u0275text(101, "AB-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "option");
    \u0275\u0275text(103, "O+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "option");
    \u0275\u0275text(105, "O-");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(106, "div", 33)(107, "div", 57)(108, "label", 35);
    \u0275\u0275text(109, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(110, "textarea", 58);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(111, "div", 33)(112, "div", 59)(113, "label", 35);
    \u0275\u0275text(114, "Work Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(115, "input", 60);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_11_0;
    let tmp_16_0;
    let tmp_18_0;
    const picker1_r3 = \u0275\u0275reference(33);
    const picker2_r4 = \u0275\u0275reference(70);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. John Doe" : "");
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. john.doe@email.com" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. Engineering" : "");
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. Software Engineer" : "");
    \u0275\u0275advance(6);
    \u0275\u0275property("matDatepicker", picker1_r3);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker1_r3);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(19, _c0, !((tmp_9_0 = ctx_r1.employeeForm.get("type")) == null ? null : tmp_9_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select type" : null);
    \u0275\u0275advance(15);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(21, _c0, !((tmp_11_0 = ctx_r1.employeeForm.get("assigning_manager")) == null ? null : tmp_11_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select a manager" : null);
    \u0275\u0275advance(10);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. 9876543210" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", picker2_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker2_r4);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(23, _c0, !((tmp_16_0 = ctx_r1.employeeForm.get("gender")) == null ? null : tmp_16_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select gender" : null);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(25, _c0, !((tmp_18_0 = ctx_r1.employeeForm.get("bloodgroup")) == null ? null : tmp_18_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select blood group" : null);
    \u0275\u0275advance(23);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. 123 Main St, City, State" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. Mumbai" : "");
  }
}
function AddEmployee_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 61)(2, "h5", 62);
    \u0275\u0275text(3, "Financial & Compliance Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 33)(5, "div", 63)(6, "label");
    \u0275\u0275text(7, "Aadhaar Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div");
    \u0275\u0275element(9, "input", 64);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 33)(11, "div", 63)(12, "label");
    \u0275\u0275text(13, "PAN Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div");
    \u0275\u0275element(15, "input", 65);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 66)(17, "h5", 62);
    \u0275\u0275text(18, "Bank Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 67)(20, "div", 33)(21, "div", 63)(22, "label");
    \u0275\u0275text(23, "Account Holder Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div");
    \u0275\u0275element(25, "input", 68);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 33)(27, "div", 63)(28, "label");
    \u0275\u0275text(29, "Bank Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div");
    \u0275\u0275element(31, "input", 69);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 33)(33, "div", 63)(34, "label");
    \u0275\u0275text(35, "Account Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div");
    \u0275\u0275element(37, "input", 70);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 33)(39, "div", 63)(40, "label");
    \u0275\u0275text(41, "IFSC Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div");
    \u0275\u0275element(43, "input", 71);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. 1234 5678 9012" : "");
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. ABCDE1234F" : "");
    \u0275\u0275advance(10);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. John Doe" : "");
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. HDFC Bank" : "");
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. 1234567890" : "");
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. HDFC0001234" : "");
  }
}
function AddEmployee_button_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function AddEmployee_button_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevStep());
    });
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 74);
    \u0275\u0275listener("click", function AddEmployee_button_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275text(1, "Save & Next");
    \u0275\u0275elementEnd();
  }
}
var AddEmployee = class _AddEmployee {
  router;
  fb;
  fetchResource;
  employeeService;
  cdr;
  toastr;
  open = false;
  employeeData = null;
  mode = "add";
  close = new EventEmitter();
  step = 1;
  employeeForm;
  user_id = 0;
  loading = false;
  constructor(router, fb, fetchResource, employeeService, cdr, toastr) {
    this.router = router;
    this.fb = fb;
    this.fetchResource = fetchResource;
    this.employeeService = employeeService;
    this.cdr = cdr;
    this.toastr = toastr;
    this.employeeForm = this.fb.group({
      id: [""],
      name: ["", [Validators.required, this.fullNameValidator]],
      email: ["", [Validators.required, Validators.email, this.acelucidEmailValidator]],
      google_id: [""],
      email_verified_at: [""],
      employee_id: [""],
      status: ["Inactive"],
      designation: [""],
      department: [""],
      type: [""],
      joining_date: [""],
      phone_number: ["", [Validators.required, this.phoneNumberValidator]],
      dob: [""],
      gender: [""],
      bloodgroup: [""],
      address: [""],
      work_location: [""],
      assigning_manager: [""],
      aadhaar: [""],
      pan: [""],
      accountHolder: [""],
      bankName: [""],
      accountNumber: [""],
      ifsc: [""],
      created_at: [""],
      updated_at: [""]
    });
  }
  acelucidEmailValidator(control) {
    const value = control.value;
    if (value && !value.endsWith("@acelucid.com")) {
      return { acelucidDomain: true };
    }
    return null;
  }
  fullNameValidator(control) {
    const value = control.value;
    if (value && /[^a-zA-Z.\s]/.test(value)) {
      return { invalidFullName: true };
    }
    return null;
  }
  phoneNumberValidator(control) {
    const value = control.value;
    if (value && !/^[0-9]{10}$/.test(value)) {
      return { invalidPhoneNumber: true };
    }
    return null;
  }
  ngOnInit() {
    if (this.employeeData) {
      this.user_id = this.employeeData.id;
      const patchData = __spreadValues({}, this.employeeData);
      ["gender", "assigning_manager", "type"].forEach((field) => {
        if (patchData[field] && typeof patchData[field] === "string") {
          patchData[field] = patchData[field].charAt(0).toUpperCase() + patchData[field].slice(1);
        }
      });
      this.employeeForm.patchValue(patchData);
      if (this.employeeData.data) {
        this.employeeForm.patchValue({
          aadhaar: this.employeeData.data.aadhaar_number,
          pan: this.employeeData.data.pan_number,
          accountHolder: this.employeeData.data.account_holder_name,
          bankName: this.employeeData.data.bank_name,
          accountNumber: this.employeeData.data.account_number,
          ifsc: this.employeeData.data.ifsc_code
        });
      }
    }
  }
  ngOnChanges(changes) {
    if (changes["employeeData"] && changes["employeeData"].currentValue) {
      this.employeeForm.patchValue(changes["employeeData"].currentValue);
    }
  }
  async nextStep() {
    if (this.step < 2) {
      if (this.mode === "edit" && this.employeeForm.value.employee_id) {
        this.loading = true;
        try {
          const dataToSend = __spreadValues({}, this.employeeForm.value);
          if (dataToSend.type && typeof dataToSend.type === "string") {
            dataToSend.type = dataToSend.type.toLowerCase();
          }
          if (dataToSend.gender && typeof dataToSend.gender === "string") {
            dataToSend.gender = dataToSend.gender.toLowerCase();
          }
          const result = await this.fetchResource.fetch(this.employeeService.updateEmployeePersonalDetails(this.user_id, dataToSend));
          if (result) {
            this.step++;
            this.cdr.detectChanges();
          } else {
            this.toastr.error("Failed to update employee details", "Error");
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error) {
          this.toastr.error(error?.message || "Failed to update employee details", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        } finally {
          if (this.loading) {
            this.loading = false;
            this.cdr.detectChanges();
          }
        }
      } else if (this.mode === "add") {
        if (this.employeeForm.get("email")?.errors?.["acelucidDomain"]) {
          this.toastr.error("Invalid email", "Error");
          return;
        }
        if (this.employeeForm.get("name")?.errors?.["invalidFullName"]) {
          this.toastr.error("Invalid full name", "Error");
          return;
        }
        if (this.employeeForm.get("phone_number")?.errors?.["invalidPhoneNumber"]) {
          this.toastr.error("Invalid phone number", "Error");
          return;
        }
        this.loading = true;
        try {
          const dataToSend = __spreadValues({}, this.employeeForm.value);
          if (dataToSend.type && typeof dataToSend.type === "string") {
            dataToSend.type = dataToSend.type.toLowerCase();
          }
          if (dataToSend.gender && typeof dataToSend.gender === "string") {
            dataToSend.gender = dataToSend.gender.toLowerCase();
          }
          dataToSend.status = "active";
          const result = await this.fetchResource.fetch(this.employeeService.addEmployee(dataToSend));
          if (result) {
            this.user_id = result.employee.id;
            this.step++;
            this.cdr.detectChanges();
          } else {
            this.toastr.error("Failed to add employee", "Error");
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error) {
          this.toastr.error(error?.message || "Failed to add employee", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        } finally {
          if (this.loading) {
            this.loading = false;
            this.cdr.detectChanges();
          }
        }
      } else {
        this.step++;
        this.cdr.detectChanges();
      }
    }
  }
  prevStep() {
    if (this.step > 1)
      this.step--;
  }
  onClose() {
    this.close.emit();
  }
  onSave() {
    if (this.mode === "add" && this.step === 2) {
      this.loading = true;
      const dataToSend = {
        user_id: this.user_id,
        aadhaar_number: this.employeeForm.value.aadhaar,
        pan_number: this.employeeForm.value.pan,
        account_holder_name: this.employeeForm.value.accountHolder,
        bank_name: this.employeeForm.value.bankName,
        account_number: this.employeeForm.value.accountNumber,
        ifsc_code: this.employeeForm.value.ifsc
      };
      this.fetchResource.fetch(this.employeeService.addFinancials(dataToSend)).then((result) => {
        if (result) {
          this.toastr.success("Financial details saved successfully", "Success");
          this.close.emit();
        } else {
          this.toastr.error("Failed to save financial details", "Error");
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch((error) => {
        this.toastr.error(error?.message || "Failed to save financial details", "Error");
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else if (this.mode === "edit" && this.step === 2) {
      this.loading = true;
      const dataToSend = {
        user_id: this.user_id,
        aadhaar_number: this.employeeForm.value.aadhaar,
        pan_number: this.employeeForm.value.pan,
        account_holder_name: this.employeeForm.value.accountHolder,
        bank_name: this.employeeForm.value.bankName,
        account_number: this.employeeForm.value.accountNumber,
        ifsc_code: this.employeeForm.value.ifsc
      };
      this.fetchResource.fetch(this.employeeService.updateFinancials(dataToSend)).then((result) => {
        if (result) {
          this.toastr.success("Financial details updated successfully", "Success");
          this.close.emit();
        } else {
          this.toastr.error("Failed to update financial details", "Error");
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch((error) => {
        this.toastr.error(error?.message || "Failed to update financial details", "Error");
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else {
      this.close.emit();
    }
  }
  onEmailBlur() {
    const emailControl = this.employeeForm.get("email");
    if (emailControl && emailControl.errors && emailControl.errors["acelucidDomain"]) {
      this.toastr.error("Invalid email", "Invalid Email");
    }
  }
  onNameBlur() {
    const nameControl = this.employeeForm.get("name");
    if (nameControl && nameControl.errors && nameControl.errors["invalidFullName"]) {
      this.toastr.error("Invalid full name", "Invalid Name");
    }
  }
  onPhoneNumberBlur() {
    const phoneControl = this.employeeForm.get("phone_number");
    if (phoneControl && phoneControl.errors && phoneControl.errors["invalidPhoneNumber"]) {
      this.toastr.error("Invalid phone number", "Error");
    }
  }
  static \u0275fac = function AddEmployee_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddEmployee)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(EmployeeManagement), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ToastrService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEmployee, selectors: [["app-add-employee"]], inputs: { open: "open", employeeData: "employeeData", mode: "mode" }, outputs: { close: "close" }, features: [\u0275\u0275NgOnChangesFeature], decls: 35, vars: 22, consts: [["picker1", ""], ["picker2", ""], [1, "modal-overlay"], [1, "modal-dialog"], [1, "modal-header"], [1, "modal-title", 2, "height", "10vh"], [1, "text-[#6F6C8F]", 2, "height", "10vh"], ["type", "button", 1, "close-btn", 3, "click"], [1, "stepper-wrapper"], [1, "stepper"], [1, "step-circle"], [1, "step-line-container"], [1, "step-line-left"], [1, "step-line-right"], [1, "step-labels"], [1, "modal-content"], [1, "overflow-y-auto", "AddEmpForm", 3, "ngSubmit", "formGroup"], ["style", "margin-right: 5%;", 4, "ngIf"], [4, "ngIf"], [1, "modal-footer"], [1, "footer-left"], ["type", "button", "style", "background-color: #f3f4f6; color: #333; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", 3, "click", 4, "ngIf"], [1, "footer-right"], ["type", "button", "onmouseover", "this.style.backgroundColor='#b91c1c'", "onmouseout", "this.style.backgroundColor='#ef4444'", 2, "background-color", "#ef4444", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 4, "ngIf"], ["type", "button", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 3, "click", 4, "ngIf"], [2, "margin-right", "5%"], [1, "profile-upload-row"], [1, "profile-upload"], [1, "profile-img-placeholder", "h-[20vh]", "relative"], ["src", "assets/images/GroupAddEmp.svg", "alt", "Add Employee", 1, "profile-svg", 2, "width", "60%", "height", "75%", "display", "block", "margin", "2% auto"], [1, "profile-upload-label"], ["type", "file", 2, "display", "none"], [1, "form-row"], [1, "form-group"], [1, "label-name", "font-medium"], ["formControlName", "name", 3, "blur", "placeholder"], ["formControlName", "email", 3, "blur", "placeholder"], ["formControlName", "department", 3, "placeholder"], ["formControlName", "designation", 3, "placeholder"], [1, "form-group", 2, "width", "48%", "height", "12vh"], ["appearance", "outline", 2, "width", "100%"], ["type", "text", "matInput", "", "formControlName", "joining_date", "placeholder", "dd-mm-yyyy", "readonly", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "form-group", "flex", "flex-col", 2, "width", "48%"], ["formControlName", "type", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], ["value", "", "disabled", "", "selected", "", "hidden", ""], [1, "form-group", "flex", "flex-col", 2, "width", "100%", "height", "12vh"], ["formControlName", "assigning_manager", 2, "padding-top", "2%", "padding-bottom", "2%", 3, "ngClass"], [1, "section-label", "py-3"], [1, "form-row", 2, "margin-bottom", "2%"], [1, "form-group", 2, "width", "48%"], ["type", "tel", "formControlName", "phone_number", 3, "blur", "placeholder"], [1, "form-group", "flex", "flex-col", 2, "width", "48%", "height", "12vh"], ["type", "text", "matInput", "", "formControlName", "dob", "placeholder", "dd-mm-yyyy", "readonly", "", 3, "matDatepicker"], ["formControlName", "gender", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], ["formControlName", "bloodgroup", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], [1, "form-group", "flex", "flex-col", "w-[100%]", 2, "height", "20vh", "gap", "7%"], ["formControlName", "address", 2, "padding", "8px 12px", "height", "20vh", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "placeholder"], [1, "form-group", "flex", "flex-col", 2, "width", "100%"], ["formControlName", "work_location", 3, "placeholder"], [1, "section-label", "pt-4"], [1, ""], [1, "form-group", "w-full", "font-semibold"], ["formControlName", "aadhaar", 3, "placeholder"], ["formControlName", "pan", 3, "placeholder"], [1, "section-label", "py-2"], [1, "bank-details-box", 2, "border", "1px solid #ddd", "border-radius", "6px", "padding", "16px", "margin-bottom", "16px"], ["formControlName", "accountHolder", 3, "placeholder"], ["formControlName", "bankName", 3, "placeholder"], ["formControlName", "accountNumber", 3, "placeholder"], ["formControlName", "ifsc", 3, "placeholder"], ["type", "button", 2, "background-color", "#f3f4f6", "color", "#333", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s"], ["type", "button", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"]], template: function AddEmployee_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "span", 5);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 6);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 7);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_7_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(8, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 8)(10, "div", 9)(11, "div", 10);
      \u0275\u0275text(12, "1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 11);
      \u0275\u0275element(14, "div", 12)(15, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 10);
      \u0275\u0275text(17, "2");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 14)(19, "span");
      \u0275\u0275text(20, "Employee Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span");
      \u0275\u0275text(22, "Financial & Compliance");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 15)(24, "form", 16);
      \u0275\u0275listener("ngSubmit", function AddEmployee_Template_form_ngSubmit_24_listener() {
        return ctx.onSave();
      });
      \u0275\u0275template(25, AddEmployee_div_25_Template, 116, 27, "div", 17)(26, AddEmployee_div_26_Template, 44, 6, "div", 18);
      \u0275\u0275elementStart(27, "div", 19)(28, "div", 20);
      \u0275\u0275template(29, AddEmployee_button_29_Template, 2, 0, "button", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 22)(31, "button", 23);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_31_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(32, "Cancel");
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, AddEmployee_button_33_Template, 2, 0, "button", 24)(34, AddEmployee_button_34_Template, 2, 0, "button", 25);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classProp("blur-loading", ctx.loading && ctx.step < 2);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.mode === "edit" ? "Edit Employee" : "Add New Employee");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.mode === "edit" ? "Update the employee's main details." : "Fill in the details below to add a new employee to the system");
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", ctx.step === 1)("completed", ctx.step > 1);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("filled", ctx.step > 1);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.step === 2);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("active", ctx.step === 1);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.step === 2);
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.employeeForm);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.step === 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.step === 2);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.step > 1);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.step === 2);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.step < 2);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatDatepickerModule, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, MatFormFieldModule, MatFormField, MatSuffix, MatInputModule, MatInput, MatNativeDateModule], styles: [`

.modal-overlay[_ngcontent-%COMP%] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
}
.modal-dialog[_ngcontent-%COMP%] {
  background: #fff;
  width: 40%;
  min-width: 400px;
  height: 100vh;
  max-height: 100vh;
  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: 1% 2%;
  overflow: hidden;
}
.modal-header[_ngcontent-%COMP%] {
  height: 15vh;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative !important;
  pointer-events: auto !important;
  z-index: 20;
}
.modal-title[_ngcontent-%COMP%] {
  font-size: 1.5rem;
  font-weight: bold;
  color: #FF0000;
}
.modal-content[_ngcontent-%COMP%] {
  margin-bottom: 3%;
  min-height: 0;
}
.close-btn[_ngcontent-%COMP%] {
  width: 5%;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #888;
  position: relative;
  top: -65%;
  left: 96%;
  pointer-events: auto !important;
  z-index: 9999 !important;
  height: 12vh;
}
.modal-desc[_ngcontent-%COMP%] {
  color: #888;
  margin-bottom: 16px;
  padding: 0 24px;
}
.stepper-wrapper[_ngcontent-%COMP%] {
  width: 95%;
  height: 22vh;
  padding-left: 3%;
  padding-right: 1%;
}
.stepper[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
  height: 60%;
}
.stepper[_ngcontent-%COMP%]   .step-circle[_ngcontent-%COMP%] {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #E0E0E0;
  color: #888;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.3rem;
  z-index: 2;
  transition: background 0.2s, color 0.2s;
}
.stepper[_ngcontent-%COMP%]   .step-circle.active[_ngcontent-%COMP%], 
.stepper[_ngcontent-%COMP%]   .step-circle.completed[_ngcontent-%COMP%] {
  background: #FF0000;
}
.stepper[_ngcontent-%COMP%]   .step-circle.active[_ngcontent-%COMP%] {
  color: #fff;
}
.stepper[_ngcontent-%COMP%]   .step-circle.completed[_ngcontent-%COMP%] {
  color: #fff;
}
.step-line-container[_ngcontent-%COMP%] {
  flex: 1;
  display: flex;
  align-items: center;
  height: 8px;
  margin: 0 0.5rem;
  min-width: 80px;
  position: static;
}
.step-line-left[_ngcontent-%COMP%] {
  height: 6px;
  border-radius: 3px 0 0 3px;
  background: #E0E0E0;
  flex: 1;
  margin-right: 0;
  transition: background 0.2s;
  position: static;
}
.step-line-left.filled[_ngcontent-%COMP%] {
  background: #FF0000;
}
.step-line-right[_ngcontent-%COMP%] {
  height: 6px;
  border-radius: 0 3px 3px 0;
  background: #E0E0E0;
  flex: 1;
  margin-left: 0;
  position: static;
}
.step-labels[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  margin-top: 0;
  padding: 0 8px;
}
.step-labels[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: #222;
  font-size: 1rem;
  font-weight: 500;
  margin-top: 0.25rem;
  min-width: 120px;
  text-align: center;
}
.step-labels[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {
  color: #FF0000;
  font-weight: bold;
}
.form-row[_ngcontent-%COMP%] {
  display: flex;
  gap: 8%;
  margin-bottom: 4%;
  width: 100%;
}
.form-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  flex: 1;
  padding: 1% 12px;
  border: 1px solid #BABABA;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
}
.form-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 10%;
  height: 10vh;
  width: 100%;
}
.modal-footer[_ngcontent-%COMP%] {
  position: absolute;
  left: 0;
  bottom: 0;
  top: 88%;
  width: 100%;
  background: #fff;
  padding: 16px 24px 16px 24px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  justify-content: space-between;
  z-index: 10;
}
.modal-footer[_ngcontent-%COMP%]   .footer-left[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
}
.modal-footer[_ngcontent-%COMP%]   .footer-right[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
}
.modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  padding: 8px 18px;
  border-radius: 4px;
  border: none;
  font-size: 1rem;
  cursor: pointer;
}
.modal-footer[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%] {
  background: #FF0000;
  color: #fff;
}
.modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:not([type=submit]) {
  background: #eee;
  color: #333;
}
.modal-content[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  padding-bottom: 10%;
  padding-right: 2%;
}
.AddEmpForm[_ngcontent-%COMP%] {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.AddEmpForm[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 0.5em;
  background: transparent;
}
.AddEmpForm[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background: transparent;
}
.blur-loading[_ngcontent-%COMP%] {
  filter: blur(1.5px);
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  transition: filter 0.2s;
}
.modal-content[_ngcontent-%COMP%], 
.modal-dialog[_ngcontent-%COMP%] {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar, 
.modal-dialog[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 8px;
  background: #f5f5f5;
}
.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb, 
.modal-dialog[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background: #b0b0b0;
  border-radius: 4px;
}
select[_ngcontent-%COMP%], 
.modal-content[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {
  color: #222;
  border: 1px solid #bababa;
  border-radius: 4px;
  padding: 1% 40px 1% 16px;
  font-size: 1rem;
  font-family: inherit;
  background: #fff;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url('data:image/svg+xml;utf8,<svg fill="%238a99a7" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px 20px;
  transition: border-color 0.2s;
  width: 100%;
  box-sizing: border-box;
}
input[_ngcontent-%COMP%]::placeholder {
  color: #bababa;
  opacity: 1;
}
.label-name[_ngcontent-%COMP%] {
  font-family: "Outfit", sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 21.6px;
  letter-spacing: 0px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.mat-mdc-form-field[_ngcontent-%COMP%] {
  font-family: "Outfit", sans-serif;
}
  .mat-mdc-form-field-infix {
  padding-top: 2% !important;
  padding-bottom: 1% !important;
  min-height: 4% !important;
  width: 0px !important;
}
  .mat-mdc-text-field-wrapper {
  padding: 0px !important;
}
  input::placeholder, 
  textarea::placeholder {
  color: #8a99a7 !important;
  opacity: 1 !important;
}
  .mdc-notched-outline, 
  .mdc-notched-outline__leading, 
  .mdc-notched-outline__notch, 
  .mdc-notched-outline__trailing {
  border-color: #BABABA !important;
}
select.placeholder[_ngcontent-%COMP%] {
  cursor: default !important;
  color: #9eabb6 !important;
  background-color: #fff;
  font-weight: 400;
  border-color: #bababa;
  opacity: 1;
}
/*# sourceMappingURL=add-employee.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddEmployee, [{
    type: Component,
    args: [{ selector: "app-add-employee", standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatNativeDateModule], template: `<div class="modal-overlay">\r
  <div class="modal-dialog" [class.blur-loading]="loading && step < 2">\r
    <div class="modal-header">\r
      <span class="modal-title" style="height: 10vh;">{{ mode === 'edit' ? 'Edit Employee' : 'Add New Employee' }}</span>\r
      <p class="text-[#6F6C8F]" style="height: 10vh;">{{ mode === 'edit' ? "Update the employee's main details." : 'Fill in the details below to add a new employee to the system' }}</p>\r
      <button type="button" (click)="onClose()" class="close-btn">&times;</button>\r
    </div>\r
    <div class="stepper-wrapper">\r
      <div class="stepper">\r
        <div class="step-circle" [class.active]="step === 1" [class.completed]="step > 1">1</div>\r
        <div class="step-line-container">\r
          <div class="step-line-left" [class.filled]="step > 1"></div>\r
          <div class="step-line-right"></div>\r
        </div>\r
        <div class="step-circle" [class.active]="step === 2">2</div>\r
      </div>\r
      <div class="step-labels">\r
        <span [class.active]="step === 1">Employee Details</span>\r
        <span [class.active]="step === 2">Financial & Compliance</span>\r
      </div>\r
    </div>\r
    <div class="modal-content">\r
      <form [formGroup]="employeeForm" (ngSubmit)="onSave()" class="overflow-y-auto AddEmpForm">\r
        <div *ngIf="step === 1" style="margin-right: 5%;">\r
          <div class="profile-upload-row">\r
            <div class="profile-upload">\r
              <div class="profile-img-placeholder h-[20vh] relative ">\r
                <img src="assets/images/GroupAddEmp.svg" alt="Add Employee" class="profile-svg" style="width: 60%; height: 75%; display: block; margin: 2% auto;" />\r
                <label class="profile-upload-label">\r
                  <input type="file" style="display:none" />\r
                </label>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label class="label-name font-medium">Full Name</label>\r
              <input formControlName="name" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" (blur)="onNameBlur()" />\r
            </div>\r
            <div class="form-group">\r
              <label class="label-name font-medium">Email Address</label>\r
              <input formControlName="email" [placeholder]="mode === 'add' ? 'e.g. john.doe@email.com' : ''" (blur)="onEmailBlur()" />\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label class="label-name font-medium">Department/Team</label>\r
              <input formControlName="department" [placeholder]="mode === 'add' ? 'e.g. Engineering' : ''" />\r
            </div>\r
            <div class="form-group">\r
              <label class="label-name font-medium">Designation/Job Title</label>\r
              <input formControlName="designation" [placeholder]="mode === 'add' ? 'e.g. Software Engineer' : ''" />\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group" style="width: 48%; height: 12vh;">\r
              <label class="label-name font-medium">Date of Joining</label>\r
              <mat-form-field appearance="outline" style="width: 100%;">\r
                <input\r
                  type="text"\r
                  matInput\r
                  [matDatepicker]="picker1"\r
                  formControlName="joining_date"\r
                  placeholder="dd-mm-yyyy"\r
                  readonly\r
                />\r
                <mat-datepicker-toggle matSuffix [for]="picker1"></mat-datepicker-toggle>\r
                <mat-datepicker #picker1></mat-datepicker>\r
              </mat-form-field>\r
            </div>\r
            <div class="form-group flex flex-col" style="width: 48%;">\r
              <label class="label-name font-medium">Employment Type</label>\r
              <select formControlName="type" [ngClass]="{'placeholder': !employeeForm.get('type')?.value}" [attr.placeholder]="mode === 'add' ? 'Select type' : null" style="padding-top: 3%;padding-bottom: 3%;">\r
                <option value="" disabled selected hidden>Select type</option>\r
                <option>Full-time</option>\r
                <option>Part-time</option>\r
                <option>Contract</option>\r
                <option>Intern</option>\r
              </select>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col "style="width: 100%; height: 12vh;">\r
              <label class="label-name font-medium">Assigning Manager</label>\r
              <select formControlName="assigning_manager" [ngClass]="{'placeholder': !employeeForm.get('assigning_manager')?.value}" [attr.placeholder]="mode === 'add' ? 'Select a manager' : null" style="padding-top: 2%;padding-bottom: 2%;">\r
                <option value="" disabled selected hidden>Select a manager</option>\r
              </select>\r
            </div>\r
          </div>\r
          <div class="section-label py-3"><h5>Personal Information (Optional)</h5></div>\r
          <div class="form-row" style="margin-bottom: 2%;">\r
            <div class="form-group" style="width: 48%;">\r
              <label class="label-name font-medium">Phone Number</label>\r
              <input type="tel" formControlName="phone_number" [placeholder]="mode === 'add' ? 'e.g. 9876543210' : ''" (blur)="onPhoneNumberBlur()" />\r
            </div>\r
            <div class="form-group flex flex-col" style="width: 48%; height: 12vh;">\r
              <label class="label-name font-medium">Date of Birth</label>\r
              <mat-form-field appearance="outline" style="width: 100%;">\r
                <input\r
                  type="text"\r
                  matInput\r
                  [matDatepicker]="picker2"\r
                  formControlName="dob"\r
                  placeholder="dd-mm-yyyy"\r
                  readonly\r
                />\r
                <mat-datepicker-toggle matSuffix [for]="picker2"></mat-datepicker-toggle>\r
                <mat-datepicker #picker2></mat-datepicker>\r
              </mat-form-field>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col" style="width: 48%;">\r
              <label class="label-name font-medium">Gender</label>\r
              <select formControlName="gender" [ngClass]="{'placeholder': !employeeForm.get('gender')?.value}" [attr.placeholder]="mode === 'add' ? 'Select gender' : null" style="padding-top: 3%;padding-bottom: 3%;">\r
                <option value="" disabled selected hidden>Select gender</option>\r
                <option>Male</option>\r
                <option>Female</option>\r
                <option>Other</option>\r
              </select>\r
            </div>\r
            <div class="form-group flex flex-col" style="width: 48%;">\r
              <label class="label-name font-medium">Blood Group</label>\r
              <select formControlName="bloodgroup" [ngClass]="{'placeholder': !employeeForm.get('bloodgroup')?.value}" [attr.placeholder]="mode === 'add' ? 'Select blood group' : null" style="padding-top: 3%;padding-bottom: 3%;"\r
              >\r
                <option value="" disabled selected hidden>Select blood group</option>\r
                <option>A+</option>\r
                <option>A-</option>\r
                <option>B+</option>\r
                <option>B-</option>\r
                <option>AB+</option>\r
                <option>AB-</option>\r
                <option>O+</option>\r
                <option>O-</option>\r
              </select>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col w-[100%]" style="height: 20vh; gap: 7%;">\r
              <label class="label-name font-medium">Address</label>\r
              <textarea formControlName="address" [placeholder]="mode === 'add' ? 'e.g. 123 Main St, City, State' : ''" style="padding: 8px 12px; height: 20vh;\r
              border: 1px solid #ddd;\r
              border-radius: 4px;\r
              font-size: 1rem;"></textarea>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col " style="width: 100%;">\r
              <label class="label-name font-medium">Work Location</label>\r
              <input formControlName="work_location" [placeholder]="mode === 'add' ? 'e.g. Mumbai' : ''" />\r
            </div>\r
          </div>\r
        </div>\r
        <div *ngIf="step === 2">\r
          <div class="section-label pt-4"><h5 class="">Financial & Compliance Information (Optional)</h5></div>\r
          <div class="form-row">\r
            <div class="form-group w-full font-semibold">\r
              <label>Aadhaar Number</label>\r
              <div>\r
                <input formControlName="aadhaar" [placeholder]="mode === 'add' ? 'e.g. 1234 5678 9012' : ''" />\r
              </div>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group w-full font-semibold">\r
              <label>PAN Number</label>\r
              <div>\r
                <input formControlName="pan" [placeholder]="mode === 'add' ? 'e.g. ABCDE1234F' : ''" />\r
              </div>\r
            </div>\r
          </div>\r
          <div class="section-label py-2"><h5 class="">Bank Details</h5></div>\r
          <div class="bank-details-box" style="border: 1px solid #ddd; border-radius: 6px; padding: 16px; margin-bottom: 16px;">\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold">\r
                <label>Account Holder Name</label>\r
                <div>\r
                  <input formControlName="accountHolder" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" />\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold">\r
                <label>Bank Name</label>\r
                <div>\r
                  <input formControlName="bankName" [placeholder]="mode === 'add' ? 'e.g. HDFC Bank' : ''" />\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold">\r
                <label>Account Number</label>\r
                <div>\r
                  <input formControlName="accountNumber" [placeholder]="mode === 'add' ? 'e.g. 1234567890' : ''" />\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold">\r
                <label>IFSC Code</label>\r
                <div>\r
                  <input formControlName="ifsc" [placeholder]="mode === 'add' ? 'e.g. HDFC0001234' : ''" />\r
                </div>\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
        <div class="modal-footer">\r
          <div class="footer-left">\r
            <button type="button" *ngIf="step > 1" (click)="prevStep()" style="background-color: #f3f4f6; color: #333; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;">Back</button>\r
          </div>\r
          <div class="footer-right">\r
            <button type="button" (click)="onClose()" style="background-color: #ef4444; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;" onmouseover="this.style.backgroundColor='#b91c1c'" onmouseout="this.style.backgroundColor='#ef4444'">Cancel</button>\r
            <button type="submit" *ngIf="step === 2" style="background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s;" onmouseover="this.style.backgroundColor='#16a34a'" onmouseout="this.style.backgroundColor='#22c55e'">Save</button>\r
            <button type="button" *ngIf="step < 2" (click)="nextStep()" style="background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;" onmouseover="this.style.backgroundColor='#16a34a'" onmouseout="this.style.backgroundColor='#22c55e'">Save & Next</button>\r
          </div>\r
        </div>\r
      </form>\r
    </div>\r
  </div>\r
</div>\r
`, styles: [`/* src/components/employee-management/add-employee/add-employee.css */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
}
.modal-dialog {
  background: #fff;
  width: 40%;
  min-width: 400px;
  height: 100vh;
  max-height: 100vh;
  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: 1% 2%;
  overflow: hidden;
}
.modal-header {
  height: 15vh;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative !important;
  pointer-events: auto !important;
  z-index: 20;
}
.modal-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #FF0000;
}
.modal-content {
  margin-bottom: 3%;
  min-height: 0;
}
.close-btn {
  width: 5%;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #888;
  position: relative;
  top: -65%;
  left: 96%;
  pointer-events: auto !important;
  z-index: 9999 !important;
  height: 12vh;
}
.modal-desc {
  color: #888;
  margin-bottom: 16px;
  padding: 0 24px;
}
.stepper-wrapper {
  width: 95%;
  height: 22vh;
  padding-left: 3%;
  padding-right: 1%;
}
.stepper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
  height: 60%;
}
.stepper .step-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #E0E0E0;
  color: #888;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.3rem;
  z-index: 2;
  transition: background 0.2s, color 0.2s;
}
.stepper .step-circle.active,
.stepper .step-circle.completed {
  background: #FF0000;
}
.stepper .step-circle.active {
  color: #fff;
}
.stepper .step-circle.completed {
  color: #fff;
}
.step-line-container {
  flex: 1;
  display: flex;
  align-items: center;
  height: 8px;
  margin: 0 0.5rem;
  min-width: 80px;
  position: static;
}
.step-line-left {
  height: 6px;
  border-radius: 3px 0 0 3px;
  background: #E0E0E0;
  flex: 1;
  margin-right: 0;
  transition: background 0.2s;
  position: static;
}
.step-line-left.filled {
  background: #FF0000;
}
.step-line-right {
  height: 6px;
  border-radius: 0 3px 3px 0;
  background: #E0E0E0;
  flex: 1;
  margin-left: 0;
  position: static;
}
.step-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 0;
  padding: 0 8px;
}
.step-labels span {
  color: #222;
  font-size: 1rem;
  font-weight: 500;
  margin-top: 0.25rem;
  min-width: 120px;
  text-align: center;
}
.step-labels .active {
  color: #FF0000;
  font-weight: bold;
}
.form-row {
  display: flex;
  gap: 8%;
  margin-bottom: 4%;
  width: 100%;
}
.form-row input {
  flex: 1;
  padding: 1% 12px;
  border: 1px solid #BABABA;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 10%;
  height: 10vh;
  width: 100%;
}
.modal-footer {
  position: absolute;
  left: 0;
  bottom: 0;
  top: 88%;
  width: 100%;
  background: #fff;
  padding: 16px 24px 16px 24px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  justify-content: space-between;
  z-index: 10;
}
.modal-footer .footer-left {
  display: flex;
  align-items: center;
}
.modal-footer .footer-right {
  display: flex;
  align-items: center;
}
.modal-footer button {
  padding: 8px 18px;
  border-radius: 4px;
  border: none;
  font-size: 1rem;
  cursor: pointer;
}
.modal-footer button[type=submit] {
  background: #FF0000;
  color: #fff;
}
.modal-footer button:not([type=submit]) {
  background: #eee;
  color: #333;
}
.modal-content {
  flex: 1 1 auto;
  padding-bottom: 10%;
  padding-right: 2%;
}
.AddEmpForm {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.AddEmpForm::-webkit-scrollbar {
  width: 0.5em;
  background: transparent;
}
.AddEmpForm::-webkit-scrollbar-thumb {
  background: transparent;
}
.blur-loading {
  filter: blur(1.5px);
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  transition: filter 0.2s;
}
.modal-content,
.modal-dialog {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.modal-content::-webkit-scrollbar,
.modal-dialog::-webkit-scrollbar {
  width: 8px;
  background: #f5f5f5;
}
.modal-content::-webkit-scrollbar-thumb,
.modal-dialog::-webkit-scrollbar-thumb {
  background: #b0b0b0;
  border-radius: 4px;
}
select,
.modal-content select {
  color: #222;
  border: 1px solid #bababa;
  border-radius: 4px;
  padding: 1% 40px 1% 16px;
  font-size: 1rem;
  font-family: inherit;
  background: #fff;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url('data:image/svg+xml;utf8,<svg fill="%238a99a7" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px 20px;
  transition: border-color 0.2s;
  width: 100%;
  box-sizing: border-box;
}
input::placeholder {
  color: #bababa;
  opacity: 1;
}
.label-name {
  font-family: "Outfit", sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 21.6px;
  letter-spacing: 0px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.mat-mdc-form-field {
  font-family: "Outfit", sans-serif;
}
::ng-deep .mat-mdc-form-field-infix {
  padding-top: 2% !important;
  padding-bottom: 1% !important;
  min-height: 4% !important;
  width: 0px !important;
}
::ng-deep .mat-mdc-text-field-wrapper {
  padding: 0px !important;
}
::ng-deep input::placeholder,
::ng-deep textarea::placeholder {
  color: #8a99a7 !important;
  opacity: 1 !important;
}
::ng-deep .mdc-notched-outline,
::ng-deep .mdc-notched-outline__leading,
::ng-deep .mdc-notched-outline__notch,
::ng-deep .mdc-notched-outline__trailing {
  border-color: #BABABA !important;
}
select.placeholder {
  cursor: default !important;
  color: #9eabb6 !important;
  background-color: #fff;
  font-weight: 400;
  border-color: #bababa;
  opacity: 1;
}
/*# sourceMappingURL=add-employee.css.map */
`] }]
  }], () => [{ type: Router }, { type: FormBuilder }, { type: FetchResource }, { type: EmployeeManagement }, { type: ChangeDetectorRef }, { type: ToastrService }], { open: [{
    type: Input
  }], employeeData: [{
    type: Input
  }], mode: [{
    type: Input
  }], close: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEmployee, { className: "AddEmployee", filePath: "src/components/employee-management/add-employee/add-employee.ts", lineNumber: 20 });
})();

export {
  AddEmployee
};
//# sourceMappingURL=chunk-JWTACH4L.js.map
