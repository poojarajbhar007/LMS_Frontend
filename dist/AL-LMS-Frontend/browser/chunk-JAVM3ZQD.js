import {
  Router
} from "./chunk-7D4FL3FW.js";
import {
  EmployeeManagement
} from "./chunk-TZUUO6VL.js";
import {
  FetchResource
} from "./chunk-SCH3GUDU.js";
import {
  ToastrService
} from "./chunk-L4RZCYHK.js";
import {
  CommonModule,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgIf,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-CI7BXLH4.js";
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-IMQZYDDY.js";

// src/components/employee-management/add-employee/add-employee.ts
function AddEmployee_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 22)(2, "div", 23)(3, "div", 24);
    \u0275\u0275element(4, "i", 25);
    \u0275\u0275elementStart(5, "label", 26);
    \u0275\u0275element(6, "input", 27);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(7, "div", 28)(8, "div", 29)(9, "label");
    \u0275\u0275text(10, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 30);
    \u0275\u0275listener("blur", function AddEmployee_div_23_Template_input_blur_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNameBlur());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 29)(13, "label");
    \u0275\u0275text(14, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 31);
    \u0275\u0275listener("blur", function AddEmployee_div_23_Template_input_blur_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onEmailBlur());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 28)(17, "div", 29)(18, "label");
    \u0275\u0275text(19, "Department/Team");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "input", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 29)(22, "label");
    \u0275\u0275text(23, "Designation/Job Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 28)(26, "div", 34)(27, "label");
    \u0275\u0275text(28, "Date of Joining");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 36)(31, "label");
    \u0275\u0275text(32, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "select", 37)(34, "option", 38);
    \u0275\u0275text(35, "Select type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "option");
    \u0275\u0275text(37, "Full-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "option");
    \u0275\u0275text(39, "Part-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "option");
    \u0275\u0275text(41, "Contract");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "option");
    \u0275\u0275text(43, "Intern");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(44, "div", 28)(45, "div", 39)(46, "label");
    \u0275\u0275text(47, "Assigning Manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "select", 40)(49, "option", 38);
    \u0275\u0275text(50, "Select a manager");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "div", 41)(52, "h3", 42);
    \u0275\u0275text(53, "Personal Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 28)(55, "div", 43)(56, "label");
    \u0275\u0275text(57, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "input", 44);
    \u0275\u0275listener("blur", function AddEmployee_div_23_Template_input_blur_58_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPhoneNumberBlur());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 45)(60, "label");
    \u0275\u0275text(61, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275element(62, "input", 46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 28)(64, "div", 45)(65, "label");
    \u0275\u0275text(66, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "select", 47)(68, "option", 38);
    \u0275\u0275text(69, "Select gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "option");
    \u0275\u0275text(71, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "option");
    \u0275\u0275text(73, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "option");
    \u0275\u0275text(75, "Other");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(76, "div", 45)(77, "label");
    \u0275\u0275text(78, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "select", 48)(80, "option", 38);
    \u0275\u0275text(81, "Select blood group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "option");
    \u0275\u0275text(83, "A+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "option");
    \u0275\u0275text(85, "A-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "option");
    \u0275\u0275text(87, "B+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "option");
    \u0275\u0275text(89, "B-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "option");
    \u0275\u0275text(91, "AB+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "option");
    \u0275\u0275text(93, "AB-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "option");
    \u0275\u0275text(95, "O+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "option");
    \u0275\u0275text(97, "O-");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(98, "div", 28)(99, "div", 49)(100, "label");
    \u0275\u0275text(101, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(102, "textarea", 50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(103, "div", 28)(104, "div", 39)(105, "label");
    \u0275\u0275text(106, "Work Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(107, "input", 51);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. John Doe" : "");
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. john.doe@email.com" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. Engineering" : "");
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. Software Engineer" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "YYYY-MM-DD" : "");
    \u0275\u0275advance(4);
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select type" : null);
    \u0275\u0275advance(15);
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select a manager" : null);
    \u0275\u0275advance(10);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. 9876543210" : "");
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "YYYY-MM-DD" : "");
    \u0275\u0275advance(5);
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select gender" : null);
    \u0275\u0275advance(12);
    \u0275\u0275attribute("placeholder", ctx_r1.mode === "add" ? "Select blood group" : null);
    \u0275\u0275advance(23);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. 123 Main St, City, State" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r1.mode === "add" ? "e.g. Mumbai" : "");
  }
}
function AddEmployee_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 52)(2, "h3", 42);
    \u0275\u0275text(3, "Financial & Compliance Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 28)(5, "div", 53)(6, "label");
    \u0275\u0275text(7, "Aadhaar Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div");
    \u0275\u0275element(9, "input", 54);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 28)(11, "div", 53)(12, "label");
    \u0275\u0275text(13, "PAN Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div");
    \u0275\u0275element(15, "input", 55);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 41)(17, "h3", 42);
    \u0275\u0275text(18, "Bank Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 56)(20, "div", 28)(21, "div", 53)(22, "label");
    \u0275\u0275text(23, "Account Holder Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div");
    \u0275\u0275element(25, "input", 57);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 28)(27, "div", 53)(28, "label");
    \u0275\u0275text(29, "Bank Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div");
    \u0275\u0275element(31, "input", 58);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 28)(33, "div", 53)(34, "label");
    \u0275\u0275text(35, "Account Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div");
    \u0275\u0275element(37, "input", 59);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 28)(39, "div", 53)(40, "label");
    \u0275\u0275text(41, "IFSC Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div");
    \u0275\u0275element(43, "input", 60);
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
function AddEmployee_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function AddEmployee_button_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevStep());
    });
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 63);
    \u0275\u0275listener("click", function AddEmployee_button_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEmployee, selectors: [["app-add-employee"]], inputs: { open: "open", employeeData: "employeeData", mode: "mode" }, outputs: { close: "close" }, features: [\u0275\u0275NgOnChangesFeature], decls: 33, vars: 21, consts: [[1, "modal-overlay"], [1, "modal-dialog"], [1, "modal-header"], [1, "modal-title"], [1, "close-btn", 3, "click"], [1, "stepper-wrapper"], [1, "stepper"], [1, "step-circle"], [1, "step-line-container"], [1, "step-line-left"], [1, "step-line-right"], [1, "step-labels"], [1, "modal-content"], [3, "ngSubmit", "formGroup"], [4, "ngIf"], [1, "modal-footer"], [1, "footer-left"], ["type", "button", "style", "background-color: #f3f4f6; color: #333; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", 3, "click", 4, "ngIf"], [1, "footer-right"], ["type", "button", "onmouseover", "this.style.backgroundColor='#b91c1c'", "onmouseout", "this.style.backgroundColor='#ef4444'", 2, "background-color", "#ef4444", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 4, "ngIf"], ["type", "button", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 3, "click", 4, "ngIf"], [1, "profile-upload-row"], [1, "profile-upload"], [1, "profile-img-placeholder", "pl-40", "h-[20vh]", "relative", "pt-4"], [1, "fa-solid", "fa-user-plus", "fa-3x", "text-[var(--THEME_COLOR_RED)]", "p-5", "rounded-full", "border-2"], [1, "profile-upload-label"], ["type", "file", 2, "display", "none"], [1, "form-row"], [1, "form-group"], ["formControlName", "name", 3, "blur", "placeholder"], ["formControlName", "email", 3, "blur", "placeholder"], ["formControlName", "department", 3, "placeholder"], ["formControlName", "designation", 3, "placeholder"], [1, "form-group", 2, "width", "46.5%"], ["type", "date", "formControlName", "joining_date", 3, "placeholder"], [1, "form-group", 2, "width", "49%"], ["formControlName", "type"], ["value", ""], [1, "form-group", "flex", "flex-col", 2, "width", "100%"], ["formControlName", "assigning_manager"], [1, "section-label", "py-2"], [1, "text-lg"], [1, "form-group", "w-[48%]"], ["formControlName", "phone_number", 3, "blur", "placeholder"], [1, "form-group", "flex", "flex-col", 2, "width", "48%"], ["type", "date", "formControlName", "dob", 3, "placeholder"], ["formControlName", "gender"], ["formControlName", "bloodgroup"], [1, "form-group", "flex", "flex-col", "w-[100%]"], ["formControlName", "address", 2, "padding", "8px 12px", "height", "20vh", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "placeholder"], ["formControlName", "work_location", 3, "placeholder"], [1, "section-label", "py-4"], [1, "form-group", "w-full"], ["formControlName", "aadhaar", 3, "placeholder"], ["formControlName", "pan", 3, "placeholder"], [1, "bank-details-box", 2, "border", "1px solid #ddd", "border-radius", "6px", "padding", "16px", "margin-bottom", "16px"], ["formControlName", "accountHolder", 3, "placeholder"], ["formControlName", "bankName", 3, "placeholder"], ["formControlName", "accountNumber", 3, "placeholder"], ["formControlName", "ifsc", 3, "placeholder"], ["type", "button", 2, "background-color", "#f3f4f6", "color", "#333", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s"], ["type", "button", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"]], template: function AddEmployee_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 4);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_5_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(6, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "div", 7);
      \u0275\u0275text(10, "1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8);
      \u0275\u0275element(12, "div", 9)(13, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 7);
      \u0275\u0275text(15, "2");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 11)(17, "span");
      \u0275\u0275text(18, "Employee Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "span");
      \u0275\u0275text(20, "Financial & Compliance");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "div", 12)(22, "form", 13);
      \u0275\u0275listener("ngSubmit", function AddEmployee_Template_form_ngSubmit_22_listener() {
        return ctx.onSave();
      });
      \u0275\u0275template(23, AddEmployee_div_23_Template, 108, 13, "div", 14)(24, AddEmployee_div_24_Template, 44, 6, "div", 14);
      \u0275\u0275elementStart(25, "div", 15)(26, "div", 16);
      \u0275\u0275template(27, AddEmployee_button_27_Template, 2, 0, "button", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 18)(29, "button", 19);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_29_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(30, "Cancel");
      \u0275\u0275elementEnd();
      \u0275\u0275template(31, AddEmployee_button_31_Template, 2, 0, "button", 20)(32, AddEmployee_button_32_Template, 2, 0, "button", 21);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classProp("blur-loading", ctx.loading && ctx.step < 2);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.mode === "edit" ? "Edit Employee" : "Add New Employee");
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
  }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], styles: [`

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
  border-radius: 8px 0 0 8px;
  width: 35%;
  min-width: 400px;
  height: 100vh;
  max-height: 100vh;
  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);
  padding: 0.5%;
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
}
.modal-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px 24px 8px 24px;
  margin-bottom: 0;
}
.modal-title[_ngcontent-%COMP%] {
  font-size: 1.5rem;
  font-weight: bold;
  color: #FF0000;
}
.close-btn[_ngcontent-%COMP%] {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #888;
}
.modal-desc[_ngcontent-%COMP%] {
  color: #888;
  margin-bottom: 16px;
  padding: 0 24px;
}
.stepper-wrapper[_ngcontent-%COMP%] {
  width: 98%;
  margin-bottom: 1%;
  height: 20vh;
  padding-left: 3%;
  padding-right: 1%;
}
.stepper[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
  height: 48px;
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
  gap: 5%;
  margin-bottom: 3%;
  width: 100%;
}
.form-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  flex: 1;
  padding: 1% 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
}
.modal-footer[_ngcontent-%COMP%] {
  position: absolute;
  left: 0;
  bottom: 0;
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
  overflow-y: auto;
  padding: 0 24px 24px 24px;
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
  padding-bottom: 80px;
}
.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 0.5em;
  background: transparent;
}
.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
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
  border: 1px solid #bfc5ce;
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
select[_ngcontent-%COMP%]:focus, 
.modal-content[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {
  border-color: #222;
  outline: none;
}
select[_ngcontent-%COMP%]:invalid, 
select[_ngcontent-%COMP%]   option[value=""][_ngcontent-%COMP%] {
  color: #8a99a7;
}
input[_ngcontent-%COMP%]::placeholder, 
textarea[_ngcontent-%COMP%]::placeholder {
  color: #8a99a7;
  opacity: 1;
}
/*# sourceMappingURL=add-employee.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddEmployee, [{
    type: Component,
    args: [{ selector: "app-add-employee", standalone: true, imports: [CommonModule, ReactiveFormsModule], template: `<div class="modal-overlay">\r
  <div class="modal-dialog" [class.blur-loading]="loading && step < 2">\r
    <div class="modal-header">\r
      <span class="modal-title">{{ mode === 'edit' ? 'Edit Employee' : 'Add New Employee' }}</span>\r
      <button class="close-btn" (click)="onClose()">&times;</button>\r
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
      <form [formGroup]="employeeForm" (ngSubmit)="onSave()">\r
        <div *ngIf="step === 1">\r
          <div class="profile-upload-row">\r
            <div class="profile-upload">\r
              <div class="profile-img-placeholder pl-40 h-[20vh] relative pt-4">\r
                <i class="fa-solid fa-user-plus fa-3x text-[var(--THEME_COLOR_RED)] p-5 rounded-full border-2"></i>\r
                <label class="profile-upload-label">\r
                  <input type="file" style="display:none" />\r
                </label>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Full Name</label>\r
              <input formControlName="name" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" (blur)="onNameBlur()" />\r
            </div>\r
            <div class="form-group">\r
              <label>Email Address</label>\r
              <input formControlName="email" [placeholder]="mode === 'add' ? 'e.g. john.doe@email.com' : ''" (blur)="onEmailBlur()" />\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Department/Team</label>\r
              <input formControlName="department" [placeholder]="mode === 'add' ? 'e.g. Engineering' : ''" />\r
            </div>\r
            <div class="form-group">\r
              <label>Designation/Job Title</label>\r
              <input formControlName="designation" [placeholder]="mode === 'add' ? 'e.g. Software Engineer' : ''" />\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group" style="width: 46.5%;">\r
              <label>Date of Joining</label>\r
              <input type="date" formControlName="joining_date" [placeholder]="mode === 'add' ? 'YYYY-MM-DD' : ''" />\r
            </div>\r
            <div class="form-group" style="width: 49%;">\r
              <label>Employment Type</label>\r
              <select formControlName="type" [attr.placeholder]="mode === 'add' ? 'Select type' : null">\r
                <option value="">Select type</option>\r
                <option>Full-time</option>\r
                <option>Part-time</option>\r
                <option>Contract</option>\r
                <option>Intern</option>\r
              </select>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col "style="width: 100%;">\r
              <label>Assigning Manager</label>\r
              <select formControlName="assigning_manager" [attr.placeholder]="mode === 'add' ? 'Select a manager' : null">\r
                <option value="">Select a manager</option>\r
              </select>\r
            </div>\r
          </div>\r
          <div class="section-label py-2"><h3 class="text-lg">Personal Information (Optional)</h3></div>\r
          <div class="form-row">\r
            <div class="form-group w-[48%]">\r
              <label>Phone Number</label>\r
              <input formControlName="phone_number" [placeholder]="mode === 'add' ? 'e.g. 9876543210' : ''" (blur)="onPhoneNumberBlur()" />\r
            </div>\r
            <div class="form-group flex flex-col " style="width: 48%;">\r
              <label>Date of Birth</label>\r
              <input type="date" formControlName="dob" [placeholder]="mode === 'add' ? 'YYYY-MM-DD' : ''" />\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col" style="width: 48%;">\r
              <label>Gender</label>\r
              <select formControlName="gender" [attr.placeholder]="mode === 'add' ? 'Select gender' : null">\r
                <option value="">Select gender</option>\r
                <option>Male</option>\r
                <option>Female</option>\r
                <option>Other</option>\r
              </select>\r
            </div>\r
            <div class="form-group flex flex-col" style="width: 48%;">\r
              <label>Blood Group</label>\r
              <select formControlName="bloodgroup" [attr.placeholder]="mode === 'add' ? 'Select blood group' : null">\r
                <option value="">Select blood group</option>\r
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
            <div class="form-group flex flex-col w-[100%]">\r
              <label>Address</label>\r
              <textarea formControlName="address" [placeholder]="mode === 'add' ? 'e.g. 123 Main St, City, State' : ''" style="padding: 8px 12px; height: 20vh;\r
              border: 1px solid #ddd;\r
              border-radius: 4px;\r
              font-size: 1rem;"></textarea>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col " style="width: 100%;">\r
              <label>Work Location</label>\r
              <input formControlName="work_location" [placeholder]="mode === 'add' ? 'e.g. Mumbai' : ''" />\r
            </div>\r
          </div>\r
        </div>\r
        <div *ngIf="step === 2">\r
          <div class="section-label py-4"><h3 class="text-lg">Financial & Compliance Information (Optional)</h3></div>\r
          <div class="form-row">\r
            <div class="form-group w-full">\r
              <label>Aadhaar Number</label>\r
              <div>\r
                <input formControlName="aadhaar" [placeholder]="mode === 'add' ? 'e.g. 1234 5678 9012' : ''" />\r
              </div>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group w-full">\r
              <label>PAN Number</label>\r
              <div>\r
                <input formControlName="pan" [placeholder]="mode === 'add' ? 'e.g. ABCDE1234F' : ''" />\r
              </div>\r
            </div>\r
          </div>\r
          <div class="section-label py-2"><h3 class="text-lg ">Bank Details</h3></div>\r
          <div class="bank-details-box" style="border: 1px solid #ddd; border-radius: 6px; padding: 16px; margin-bottom: 16px;">\r
            <div class="form-row">\r
              <div class="form-group w-full">\r
                <label>Account Holder Name</label>\r
                <div>\r
                  <input formControlName="accountHolder" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" />\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full">\r
                <label>Bank Name</label>\r
                <div>\r
                  <input formControlName="bankName" [placeholder]="mode === 'add' ? 'e.g. HDFC Bank' : ''" />\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full">\r
                <label>Account Number</label>\r
                <div>\r
                  <input formControlName="accountNumber" [placeholder]="mode === 'add' ? 'e.g. 1234567890' : ''" />\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full">\r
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
  border-radius: 8px 0 0 8px;
  width: 35%;
  min-width: 400px;
  height: 100vh;
  max-height: 100vh;
  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);
  padding: 0.5%;
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px 24px 8px 24px;
  margin-bottom: 0;
}
.modal-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #FF0000;
}
.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #888;
}
.modal-desc {
  color: #888;
  margin-bottom: 16px;
  padding: 0 24px;
}
.stepper-wrapper {
  width: 98%;
  margin-bottom: 1%;
  height: 20vh;
  padding-left: 3%;
  padding-right: 1%;
}
.stepper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
  height: 48px;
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
  gap: 5%;
  margin-bottom: 3%;
  width: 100%;
}
.form-row input {
  flex: 1;
  padding: 1% 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
}
.modal-footer {
  position: absolute;
  left: 0;
  bottom: 0;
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
  overflow-y: auto;
  padding: 0 24px 24px 24px;
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
  padding-bottom: 80px;
}
.modal-content::-webkit-scrollbar {
  width: 0.5em;
  background: transparent;
}
.modal-content::-webkit-scrollbar-thumb {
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
  border: 1px solid #bfc5ce;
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
select:focus,
.modal-content select:focus {
  border-color: #222;
  outline: none;
}
select:invalid,
select option[value=""] {
  color: #8a99a7;
}
input::placeholder,
textarea::placeholder {
  color: #8a99a7;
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEmployee, { className: "AddEmployee", filePath: "src/components/employee-management/add-employee/add-employee.ts", lineNumber: 16 });
})();

export {
  AddEmployee
};
//# sourceMappingURL=chunk-JAVM3ZQD.js.map
