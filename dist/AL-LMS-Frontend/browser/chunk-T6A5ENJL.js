import {
  CommonModule,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgIf,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-TVH4XZKS.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-IMQZYDDY.js";

// src/components/employee-management/add-employee/add-employee.ts
function AddEmployee_div_0_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 20)(2, "div", 21)(3, "div", 22);
    \u0275\u0275element(4, "i", 23);
    \u0275\u0275elementStart(5, "label", 24);
    \u0275\u0275element(6, "input", 25);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(7, "div", 26)(8, "div", 27)(9, "label");
    \u0275\u0275text(10, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.name, $event) || (ctx_r1.employeeForm.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 27)(13, "label");
    \u0275\u0275text(14, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.email, $event) || (ctx_r1.employeeForm.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 26)(17, "div", 27)(18, "label");
    \u0275\u0275text(19, "Department/Team");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.department, $event) || (ctx_r1.employeeForm.department = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 27)(22, "label");
    \u0275\u0275text(23, "Designation/Job Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.designation, $event) || (ctx_r1.employeeForm.designation = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 26)(26, "div", 32)(27, "label");
    \u0275\u0275text(28, "Date of Joining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "input", 33);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_29_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.joiningDate, $event) || (ctx_r1.employeeForm.joiningDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 34)(31, "label");
    \u0275\u0275text(32, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "select", 35);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_select_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.employmentType, $event) || (ctx_r1.employeeForm.employmentType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(34, "option", 36);
    \u0275\u0275text(35, "Select type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "option");
    \u0275\u0275text(37, "Full time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "option");
    \u0275\u0275text(39, "Part time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "option");
    \u0275\u0275text(41, "Contract");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "option");
    \u0275\u0275text(43, "Intern");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(44, "div", 26)(45, "div", 37)(46, "label");
    \u0275\u0275text(47, "Assigning Manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "select", 38);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_select_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.manager, $event) || (ctx_r1.employeeForm.manager = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(49, "option", 36);
    \u0275\u0275text(50, "Select a manager");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "div", 39)(52, "h3", 40);
    \u0275\u0275text(53, "Personal Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 26)(55, "div", 41)(56, "label");
    \u0275\u0275text(57, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_58_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.phone, $event) || (ctx_r1.employeeForm.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 37)(60, "label");
    \u0275\u0275text(61, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_62_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.dob, $event) || (ctx_r1.employeeForm.dob = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(63, "div", 26)(64, "div", 44)(65, "label");
    \u0275\u0275text(66, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "select", 45);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_select_ngModelChange_67_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.gender, $event) || (ctx_r1.employeeForm.gender = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(68, "option", 36);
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
    \u0275\u0275elementStart(76, "div", 37)(77, "label");
    \u0275\u0275text(78, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "select", 46);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_select_ngModelChange_79_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.bloodGroup, $event) || (ctx_r1.employeeForm.bloodGroup = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(80, "option", 36);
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
    \u0275\u0275elementStart(98, "div", 26)(99, "div", 47)(100, "label");
    \u0275\u0275text(101, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "textarea", 48);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_textarea_ngModelChange_102_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.address, $event) || (ctx_r1.employeeForm.address = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(103, "div", 26)(104, "div", 49)(105, "label");
    \u0275\u0275text(106, "Work Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "input", 50);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_23_Template_input_ngModelChange_107_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.workLocation, $event) || (ctx_r1.employeeForm.workLocation = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.email);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.department);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.designation);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.joiningDate);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.employmentType);
    \u0275\u0275advance(15);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.manager);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.phone);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.dob);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.gender);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.bloodGroup);
    \u0275\u0275advance(23);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.address);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.workLocation);
  }
}
function AddEmployee_div_0_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 51)(2, "h3", 40);
    \u0275\u0275text(3, "Financial & Compliance Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 26)(5, "div", 52)(6, "label");
    \u0275\u0275text(7, "Aadhaar Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div")(9, "input", 53);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_24_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.aadhaar, $event) || (ctx_r1.employeeForm.aadhaar = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "div", 26)(11, "div", 52)(12, "label");
    \u0275\u0275text(13, "PAN Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div")(15, "input", 54);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_24_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.pan, $event) || (ctx_r1.employeeForm.pan = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "div", 39)(17, "h3", 40);
    \u0275\u0275text(18, "Bank Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 55)(20, "div", 26)(21, "div", 52)(22, "label");
    \u0275\u0275text(23, "Account Holder Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div")(25, "input", 56);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_24_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.accountHolder, $event) || (ctx_r1.employeeForm.accountHolder = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "div", 26)(27, "div", 52)(28, "label");
    \u0275\u0275text(29, "Bank Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div")(31, "input", 57);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_24_Template_input_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.bankName, $event) || (ctx_r1.employeeForm.bankName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(32, "div", 26)(33, "div", 52)(34, "label");
    \u0275\u0275text(35, "Account Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div")(37, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_24_Template_input_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.accountNumber, $event) || (ctx_r1.employeeForm.accountNumber = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(38, "div", 26)(39, "div", 52)(40, "label");
    \u0275\u0275text(41, "IFSC Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div")(43, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function AddEmployee_div_0_div_24_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.employeeForm.ifsc, $event) || (ctx_r1.employeeForm.ifsc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.aadhaar);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.pan);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.accountHolder);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.bankName);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.accountNumber);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.employeeForm.ifsc);
  }
}
function AddEmployee_div_0_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function AddEmployee_div_0_button_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.prevStep());
    });
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_0_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function AddEmployee_div_0_button_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275text(1, "Next");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_0_button_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "span", 4);
    \u0275\u0275text(4, "Add New Employee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 5);
    \u0275\u0275listener("click", function AddEmployee_div_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 6)(8, "div", 7)(9, "div", 8);
    \u0275\u0275text(10, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 9);
    \u0275\u0275element(12, "div", 10)(13, "div", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 8);
    \u0275\u0275text(15, "2");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 12)(17, "span");
    \u0275\u0275text(18, "Employee Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20, "Financial & Compliance");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 13)(22, "form", 14);
    \u0275\u0275listener("ngSubmit", function AddEmployee_div_0_Template_form_ngSubmit_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSave());
    });
    \u0275\u0275template(23, AddEmployee_div_0_div_23_Template, 108, 13, "div", 15)(24, AddEmployee_div_0_div_24_Template, 44, 6, "div", 15);
    \u0275\u0275elementStart(25, "div", 16);
    \u0275\u0275template(26, AddEmployee_div_0_button_26_Template, 2, 0, "button", 17)(27, AddEmployee_div_0_button_27_Template, 2, 0, "button", 17)(28, AddEmployee_div_0_button_28_Template, 2, 0, "button", 18);
    \u0275\u0275elementStart(29, "button", 19);
    \u0275\u0275listener("click", function AddEmployee_div_0_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275text(30, "Cancel");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275classProp("active", ctx_r1.step === 1)("completed", ctx_r1.step > 1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("filled", ctx_r1.step > 1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.step === 2);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r1.step === 1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.step === 2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.step === 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.step > 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step < 2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === 2);
  }
}
var AddEmployee = class _AddEmployee {
  open = false;
  close = new EventEmitter();
  save = new EventEmitter();
  step = 1;
  employeeForm = {};
  nextStep() {
    if (this.step < 2)
      this.step++;
  }
  prevStep() {
    if (this.step > 1)
      this.step--;
  }
  onClose() {
    this.close.emit();
  }
  onSave() {
    this.save.emit(this.employeeForm);
  }
  static \u0275fac = function AddEmployee_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddEmployee)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEmployee, selectors: [["app-add-employee"]], inputs: { open: "open" }, outputs: { close: "close", save: "save" }, decls: 1, vars: 1, consts: [["class", "modal-overlay", 4, "ngIf"], [1, "modal-overlay"], [1, "modal-dialog"], [1, "modal-header"], [1, "modal-title"], [1, "close-btn", 3, "click"], [1, "stepper-wrapper"], [1, "stepper"], [1, "step-circle"], [1, "step-line-container"], [1, "step-line-left"], [1, "step-line-right"], [1, "step-labels"], [1, "modal-content"], [3, "ngSubmit"], [4, "ngIf"], [1, "modal-footer"], ["type", "button", 3, "click", 4, "ngIf"], ["type", "submit", 4, "ngIf"], ["type", "button", 3, "click"], [1, "profile-upload-row"], [1, "profile-upload"], [1, "profile-img-placeholder", "pl-50", "h-[20vh]", "relative", "pt-4"], [1, "fa-solid", "fa-user-plus", "fa-3x", "text-[var(--THEME_COLOR_RED)]", "p-5", "rounded-full", "border-2"], [1, "profile-upload-label"], ["type", "file", 2, "display", "none"], [1, "form-row"], [1, "form-group"], ["name", "name", 3, "ngModelChange", "ngModel"], ["name", "email", 3, "ngModelChange", "ngModel"], ["name", "department", 3, "ngModelChange", "ngModel"], ["name", "designation", 3, "ngModelChange", "ngModel"], [1, "form-group", "flex", "flex-col", 2, "margin-right", "4%", "width", "44%"], ["type", "date", "name", "joiningDate", 3, "ngModelChange", "ngModel"], [1, "form-group", "flex", "flex-col", 2, "width", "44%"], ["name", "employmentType", 2, "padding", "8px 12px", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "ngModelChange", "ngModel"], ["value", ""], [1, "form-group", "flex", "flex-col", "w-[44%]"], ["name", "manager", 2, "padding", "8px 12px", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "ngModelChange", "ngModel"], [1, "section-label", "py-2"], [1, "text-lg", "font-bold"], [1, "form-group", "w-[48%]"], ["name", "phone", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "dob", 3, "ngModelChange", "ngModel"], [1, "form-group", "flex", "flex-col", "w-[44%]", 2, "margin-right", "4%"], ["name", "gender", 2, "padding", "8px 12px", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "ngModelChange", "ngModel"], ["name", "bloodGroup", 2, "padding", "8px 12px", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "ngModelChange", "ngModel"], [1, "form-group", "flex", "flex-col", "w-[95%]"], ["name", "address", 2, "padding", "8px 12px", "height", "20vh", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "ngModelChange", "ngModel"], [1, "form-group", "flex", "flex-col"], ["name", "workLocation", 3, "ngModelChange", "ngModel"], [1, "section-label", "py-4"], [1, "form-group", "w-full"], ["name", "aadhaar", 3, "ngModelChange", "ngModel"], ["name", "pan", 3, "ngModelChange", "ngModel"], [1, "bank-details-box", 2, "border", "1px solid #ddd", "border-radius", "6px", "padding", "16px", "margin-bottom", "16px"], ["name", "accountHolder", 3, "ngModelChange", "ngModel"], ["name", "bankName", 3, "ngModelChange", "ngModel"], ["name", "accountNumber", 3, "ngModelChange", "ngModel"], ["name", "ifsc", 3, "ngModelChange", "ngModel"], ["type", "submit"]], template: function AddEmployee_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, AddEmployee_div_0_Template, 31, 17, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.open);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], styles: ["\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: stretch;\n  justify-content: flex-end;\n}\n.modal-dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 8px 0 0 8px;\n  width: 600px;\n  max-width: 95vw;\n  height: 100vh;\n  max-height: 100vh;\n  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);\n  padding: 0;\n  position: relative;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 32px 24px 8px 24px;\n  margin-bottom: 0;\n}\n.modal-title[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: bold;\n  color: #FF0000;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 2rem;\n  cursor: pointer;\n  color: #888;\n}\n.modal-desc[_ngcontent-%COMP%] {\n  color: #888;\n  margin-bottom: 16px;\n  padding: 0 24px;\n}\n.stepper-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 1%;\n  height: 20vh;\n  padding-left: 1%;\n  padding-right: 1%;\n}\n.stepper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  position: relative;\n  height: 48px;\n}\n.stepper[_ngcontent-%COMP%]   .step-circle[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background: #E0E0E0;\n  color: #888;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: bold;\n  font-size: 1.3rem;\n  z-index: 2;\n  transition: background 0.2s, color 0.2s;\n}\n.stepper[_ngcontent-%COMP%]   .step-circle.active[_ngcontent-%COMP%], \n.stepper[_ngcontent-%COMP%]   .step-circle.completed[_ngcontent-%COMP%] {\n  background: #FF0000;\n}\n.stepper[_ngcontent-%COMP%]   .step-circle.active[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.stepper[_ngcontent-%COMP%]   .step-circle.completed[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.step-line-container[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  height: 8px;\n  margin: 0 0.5rem;\n  min-width: 80px;\n  position: static;\n}\n.step-line-left[_ngcontent-%COMP%] {\n  height: 6px;\n  border-radius: 3px 0 0 3px;\n  background: #E0E0E0;\n  flex: 1;\n  margin-right: 0;\n  transition: background 0.2s;\n  position: static;\n}\n.step-line-left.filled[_ngcontent-%COMP%] {\n  background: #FF0000;\n}\n.step-line-right[_ngcontent-%COMP%] {\n  height: 6px;\n  border-radius: 0 3px 3px 0;\n  background: #E0E0E0;\n  flex: 1;\n  margin-left: 0;\n  position: static;\n}\n.step-labels[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-top: 0;\n  padding: 0 8px;\n}\n.step-labels[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #222;\n  font-size: 1rem;\n  font-weight: 500;\n  margin-top: 0.25rem;\n  min-width: 120px;\n  text-align: center;\n}\n.step-labels[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  color: #FF0000;\n  font-weight: bold;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 12px;\n}\n.form-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 8px 12px;\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  font-size: 1rem;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 0;\n  background: #fff;\n  border-bottom-left-radius: 8px;\n}\n.modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  border-radius: 4px;\n  border: none;\n  font-size: 1rem;\n  cursor: pointer;\n}\n.modal-footer[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%] {\n  background: #FF0000;\n  color: #fff;\n}\n.modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:not([type=submit]) {\n  background: #eee;\n  color: #333;\n}\n.modal-content[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  overflow-y: auto;\n  padding: 0 24px 24px 24px;\n  scrollbar-width: thin;\n  scrollbar-color: transparent transparent;\n}\n.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 0.5em;\n  background: transparent;\n}\n.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: transparent;\n}\n/*# sourceMappingURL=add-employee.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddEmployee, [{
    type: Component,
    args: [{ selector: "app-add-employee", standalone: true, imports: [CommonModule, FormsModule], template: '<div *ngIf="open" class="modal-overlay">\r\n  <div class="modal-dialog">\r\n    <div class="modal-header">\r\n      <span class="modal-title">Add New Employee</span>\r\n      <button class="close-btn" (click)="onClose()">&times;</button>\r\n    </div>\r\n    <div class="stepper-wrapper">\r\n      <div class="stepper">\r\n        <div class="step-circle" [class.active]="step === 1" [class.completed]="step > 1">1</div>\r\n        <div class="step-line-container">\r\n          <div class="step-line-left" [class.filled]="step > 1"></div>\r\n          <div class="step-line-right"></div>\r\n        </div>\r\n        <div class="step-circle" [class.active]="step === 2">2</div>\r\n      </div>\r\n      <div class="step-labels">\r\n        <span [class.active]="step === 1">Employee Details</span>\r\n        <span [class.active]="step === 2">Financial & Compliance</span>\r\n      </div>\r\n    </div>\r\n    <div class="modal-content">\r\n      <form (ngSubmit)="onSave()">\r\n        <div *ngIf="step === 1">\r\n          <div class="profile-upload-row">\r\n            <div class="profile-upload">\r\n              <div class="profile-img-placeholder pl-50 h-[20vh] relative pt-4">\r\n                <i class="fa-solid fa-user-plus fa-3x text-[var(--THEME_COLOR_RED)] p-5 rounded-full border-2"></i>\r\n                <label class="profile-upload-label">\r\n                  <input type="file" style="display:none" />\r\n                </label>\r\n              </div>\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group">\r\n              <label>Full Name</label>\r\n              <input [(ngModel)]="employeeForm.name" name="name" />\r\n            </div>\r\n            <div class="form-group">\r\n              <label>Email Address</label>\r\n              <input [(ngModel)]="employeeForm.email" name="email" />\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group">\r\n              <label>Department/Team</label>\r\n              <input [(ngModel)]="employeeForm.department" name="department" />\r\n            </div>\r\n            <div class="form-group">\r\n              <label>Designation/Job Title</label>\r\n              <input [(ngModel)]="employeeForm.designation" name="designation" />\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group flex flex-col" style="margin-right: 4%; width: 44%;">\r\n              <label>Date of Joining</label>\r\n              <input type="date" [(ngModel)]="employeeForm.joiningDate" name="joiningDate" />\r\n            </div>\r\n            <div class="form-group flex flex-col" style="width: 44%;">\r\n              <label>Employment Type</label>\r\n              <select [(ngModel)]="employeeForm.employmentType" name="employmentType" style="padding: 8px 12px;\r\n              border: 1px solid #ddd;\r\n              border-radius: 4px;\r\n              font-size: 1rem;">\r\n                <option value="">Select type</option>\r\n                <option>Full time</option>\r\n                <option>Part time</option>\r\n                <option>Contract</option>\r\n                <option>Intern</option>\r\n              </select>\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group flex flex-col w-[44%]">\r\n              <label>Assigning Manager</label>\r\n              <select [(ngModel)]="employeeForm.manager" name="manager" style="padding: 8px 12px;\r\n              border: 1px solid #ddd;\r\n              border-radius: 4px;\r\n              font-size: 1rem;">\r\n                <option value="">Select a manager</option>\r\n              </select>\r\n            </div>\r\n          </div>\r\n          <div class="section-label py-2"><h3 class="text-lg font-bold">Personal Information (Optional)</h3></div>\r\n          <div class="form-row">\r\n            <div class="form-group w-[48%]">\r\n              <label>Phone Number</label>\r\n              <input [(ngModel)]="employeeForm.phone" name="phone" />\r\n            </div>\r\n            <div class="form-group flex flex-col w-[44%]">\r\n              <label>Date of Birth</label>\r\n              <input type="date" [(ngModel)]="employeeForm.dob" name="dob" />\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group flex flex-col w-[44%]" style="margin-right: 4%;">\r\n              <label>Gender</label>\r\n              <select [(ngModel)]="employeeForm.gender" name="gender" style="padding: 8px 12px;\r\n              border: 1px solid #ddd;\r\n              border-radius: 4px;\r\n              font-size: 1rem;">\r\n                <option value="">Select gender</option>\r\n                <option>Male</option>\r\n                <option>Female</option>\r\n                <option>Other</option>\r\n              </select>\r\n            </div>\r\n            <div class="form-group flex flex-col w-[44%]">\r\n              <label>Blood Group</label>\r\n              <select [(ngModel)]="employeeForm.bloodGroup" name="bloodGroup" style="padding: 8px 12px;\r\n              border: 1px solid #ddd;\r\n              border-radius: 4px;\r\n              font-size: 1rem;">\r\n                <option value="">Select blood group</option>\r\n                <option>A+</option>\r\n                <option>A-</option>\r\n                <option>B+</option>\r\n                <option>B-</option>\r\n                <option>AB+</option>\r\n                <option>AB-</option>\r\n                <option>O+</option>\r\n                <option>O-</option>\r\n              </select>\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group flex flex-col w-[95%]">\r\n              <label>Address</label>\r\n              <textarea [(ngModel)]="employeeForm.address" name="address" style="padding: 8px 12px; height: 20vh;\r\n              border: 1px solid #ddd;\r\n              border-radius: 4px;\r\n              font-size: 1rem;"></textarea>\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group flex flex-col ">\r\n              <label>Work Location</label>\r\n              <input [(ngModel)]="employeeForm.workLocation" name="workLocation" />\r\n            </div>\r\n          </div>\r\n        </div>\r\n        <div *ngIf="step === 2">\r\n          <div class="section-label py-4"><h3 class="text-lg font-bold">Financial & Compliance Information (Optional)</h3></div>\r\n          <div class="form-row">\r\n            <div class="form-group w-full">\r\n              <label>Aadhaar Number</label>\r\n              <div>\r\n              <input [(ngModel)]="employeeForm.aadhaar" name="aadhaar" />\r\n              </div>\r\n            </div>\r\n          </div>\r\n          <div class="form-row">\r\n            <div class="form-group w-full">\r\n              <label>PAN Number</label>\r\n              <div>\r\n                <input [(ngModel)]="employeeForm.pan" name="pan" />\r\n              </div>\r\n            </div>\r\n          </div>\r\n          <div class="section-label py-2"><h3 class="text-lg font-bold">Bank Details</h3></div>\r\n          <div class="bank-details-box" style="border: 1px solid #ddd; border-radius: 6px; padding: 16px; margin-bottom: 16px;">\r\n            <div class="form-row">\r\n              <div class="form-group w-full">\r\n                <label>Account Holder Name</label>\r\n                <div>\r\n                  <input [(ngModel)]="employeeForm.accountHolder" name="accountHolder" />\r\n                </div>\r\n              </div>\r\n            </div>\r\n            <div class="form-row">\r\n              <div class="form-group w-full">\r\n                <label>Bank Name</label>\r\n                <div>\r\n                  <input [(ngModel)]="employeeForm.bankName" name="bankName" />\r\n                </div>\r\n              </div>\r\n            </div>\r\n            <div class="form-row">\r\n              <div class="form-group w-full">\r\n                <label>Account Number</label>\r\n                <div>\r\n                  <input [(ngModel)]="employeeForm.accountNumber" name="accountNumber" />\r\n                </div>\r\n              </div>\r\n            </div>\r\n            <div class="form-row">\r\n              <div class="form-group w-full">\r\n                <label>IFSC Code</label>\r\n                <div>\r\n                  <input [(ngModel)]="employeeForm.ifsc" name="ifsc" />\r\n                </div>\r\n              </div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n        <div class="modal-footer">\r\n          <button type="button" *ngIf="step > 1" (click)="prevStep()">Back</button>\r\n          <button type="button" *ngIf="step < 2" (click)="nextStep()">Next</button>\r\n          <button type="submit" *ngIf="step === 2">Save</button>\r\n          <button type="button" (click)="onClose()">Cancel</button>\r\n        </div>\r\n      </form>\r\n    </div>\r\n  </div>\r\n</div>\r\n', styles: ["/* src/components/employee-management/add-employee/add-employee.css */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: stretch;\n  justify-content: flex-end;\n}\n.modal-dialog {\n  background: #fff;\n  border-radius: 8px 0 0 8px;\n  width: 600px;\n  max-width: 95vw;\n  height: 100vh;\n  max-height: 100vh;\n  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);\n  padding: 0;\n  position: relative;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 32px 24px 8px 24px;\n  margin-bottom: 0;\n}\n.modal-title {\n  font-size: 1.5rem;\n  font-weight: bold;\n  color: #FF0000;\n}\n.close-btn {\n  background: none;\n  border: none;\n  font-size: 2rem;\n  cursor: pointer;\n  color: #888;\n}\n.modal-desc {\n  color: #888;\n  margin-bottom: 16px;\n  padding: 0 24px;\n}\n.stepper-wrapper {\n  width: 100%;\n  margin-bottom: 1%;\n  height: 20vh;\n  padding-left: 1%;\n  padding-right: 1%;\n}\n.stepper {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  position: relative;\n  height: 48px;\n}\n.stepper .step-circle {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background: #E0E0E0;\n  color: #888;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: bold;\n  font-size: 1.3rem;\n  z-index: 2;\n  transition: background 0.2s, color 0.2s;\n}\n.stepper .step-circle.active,\n.stepper .step-circle.completed {\n  background: #FF0000;\n}\n.stepper .step-circle.active {\n  color: #fff;\n}\n.stepper .step-circle.completed {\n  color: #fff;\n}\n.step-line-container {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  height: 8px;\n  margin: 0 0.5rem;\n  min-width: 80px;\n  position: static;\n}\n.step-line-left {\n  height: 6px;\n  border-radius: 3px 0 0 3px;\n  background: #E0E0E0;\n  flex: 1;\n  margin-right: 0;\n  transition: background 0.2s;\n  position: static;\n}\n.step-line-left.filled {\n  background: #FF0000;\n}\n.step-line-right {\n  height: 6px;\n  border-radius: 0 3px 3px 0;\n  background: #E0E0E0;\n  flex: 1;\n  margin-left: 0;\n  position: static;\n}\n.step-labels {\n  display: flex;\n  justify-content: space-between;\n  margin-top: 0;\n  padding: 0 8px;\n}\n.step-labels span {\n  color: #222;\n  font-size: 1rem;\n  font-weight: 500;\n  margin-top: 0.25rem;\n  min-width: 120px;\n  text-align: center;\n}\n.step-labels .active {\n  color: #FF0000;\n  font-weight: bold;\n}\n.form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 12px;\n}\n.form-row input {\n  flex: 1;\n  padding: 8px 12px;\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  font-size: 1rem;\n}\n.modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 0;\n  background: #fff;\n  border-bottom-left-radius: 8px;\n}\n.modal-footer button {\n  padding: 8px 18px;\n  border-radius: 4px;\n  border: none;\n  font-size: 1rem;\n  cursor: pointer;\n}\n.modal-footer button[type=submit] {\n  background: #FF0000;\n  color: #fff;\n}\n.modal-footer button:not([type=submit]) {\n  background: #eee;\n  color: #333;\n}\n.modal-content {\n  flex: 1 1 auto;\n  overflow-y: auto;\n  padding: 0 24px 24px 24px;\n  scrollbar-width: thin;\n  scrollbar-color: transparent transparent;\n}\n.modal-content::-webkit-scrollbar {\n  width: 0.5em;\n  background: transparent;\n}\n.modal-content::-webkit-scrollbar-thumb {\n  background: transparent;\n}\n/*# sourceMappingURL=add-employee.css.map */\n"] }]
  }], null, { open: [{
    type: Input
  }], close: [{
    type: Output
  }], save: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEmployee, { className: "AddEmployee", filePath: "src/components/employee-management/add-employee/add-employee.ts", lineNumber: 12 });
})();
export {
  AddEmployee
};
//# sourceMappingURL=chunk-T6A5ENJL.js.map
