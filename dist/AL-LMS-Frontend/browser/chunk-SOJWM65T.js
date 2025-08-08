import {
  MatSelectModule
} from "./chunk-XG54EVU5.js";
import {
  Router
} from "./chunk-MZWXCUPA.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle,
  MatNativeDateModule
} from "./chunk-HOYCW6RK.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-36RF2Y5F.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatSuffix
} from "./chunk-UN2J7ZDC.js";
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
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  PatternValidator,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-VPLOUCWB.js";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-WFZDCTH6.js";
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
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
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-B4KHZMIM.js";

// src/components/employee-management/add-employee/add-employee.ts
var _c0 = (a0) => ({ "placeholder": a0 });
function AddEmployee_div_25_ng_container_12_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Name is required. ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_12_p_1_ng_template_2_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Please enter a valid full name ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_12_p_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_12_p_1_ng_template_2_span_0_Template, 2, 0, "span", 22);
  }
  if (rf & 2) {
    const nameCtrl_r2 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275property("ngIf", nameCtrl_r2.errors["invalidFullName"]);
  }
}
function AddEmployee_div_25_ng_container_12_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_12_p_1_span_1_Template, 2, 0, "span", 70)(2, AddEmployee_div_25_ng_container_12_p_1_ng_template_2_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const nameInvalid_r3 = \u0275\u0275reference(3);
    const nameCtrl_r2 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", nameCtrl_r2.errors["required"])("ngIfElse", nameInvalid_r3);
  }
}
function AddEmployee_div_25_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_12_p_1_Template, 4, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const nameCtrl_r2 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (nameCtrl_r2.touched || nameCtrl_r2.dirty) && nameCtrl_r2.errors);
  }
}
function AddEmployee_div_25_ng_container_17_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Email is required ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Invalid email format ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Email must end with @acelucid.com. ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_span_0_Template, 2, 0, "span", 22);
  }
  if (rf & 2) {
    const emailCtrl_r4 = \u0275\u0275nextContext(3).ngIf;
    \u0275\u0275property("ngIf", emailCtrl_r4.errors["acelucidDomain"]);
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_span_0_Template, 2, 0, "span", 70)(1, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const emailDomain_r5 = \u0275\u0275reference(2);
    const emailCtrl_r4 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275property("ngIf", emailCtrl_r4.errors["email"])("ngIfElse", emailDomain_r5);
  }
}
function AddEmployee_div_25_ng_container_17_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_17_p_1_span_1_Template, 2, 0, "span", 70)(2, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_Template, 3, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const emailFormat_r6 = \u0275\u0275reference(3);
    const emailCtrl_r4 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", emailCtrl_r4.errors["required"])("ngIfElse", emailFormat_r6);
  }
}
function AddEmployee_div_25_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_17_p_1_Template, 4, 2, "p", 71);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const emailCtrl_r4 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (emailCtrl_r4.touched || emailCtrl_r4.dirty) && emailCtrl_r4.errors);
  }
}
function AddEmployee_div_25_ng_container_23_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275text(1, "Department is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_23_p_1_Template, 2, 0, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const departmentCtrl_r7 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (departmentCtrl_r7.touched || departmentCtrl_r7.dirty) && (departmentCtrl_r7.errors == null ? null : departmentCtrl_r7.errors["required"]));
  }
}
function AddEmployee_div_25_ng_container_28_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275text(1, "Designation is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_28_p_1_Template, 2, 0, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const designationCtrl_r8 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (designationCtrl_r8.touched || designationCtrl_r8.dirty) && (designationCtrl_r8.errors == null ? null : designationCtrl_r8.errors["required"]));
  }
}
function AddEmployee_div_25_ng_container_52_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Employment type is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_52_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_52_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const typeCtrl_r9 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", typeCtrl_r9.errors["required"]);
  }
}
function AddEmployee_div_25_ng_container_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_52_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const typeCtrl_r9 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (typeCtrl_r9.touched || typeCtrl_r9.dirty) && typeCtrl_r9.errors);
  }
}
function AddEmployee_div_25_ng_container_68_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Phone number is required. ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_68_p_1_ng_template_2_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Invalid phone number ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_68_p_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_68_p_1_ng_template_2_span_0_Template, 2, 0, "span", 22);
  }
  if (rf & 2) {
    const phoneCtrl_r11 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275property("ngIf", phoneCtrl_r11.errors["invalidPhoneNumber"]);
  }
}
function AddEmployee_div_25_ng_container_68_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_68_p_1_span_1_Template, 2, 0, "span", 70)(2, AddEmployee_div_25_ng_container_68_p_1_ng_template_2_Template, 1, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const phoneInvalid_r12 = \u0275\u0275reference(3);
    const phoneCtrl_r11 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", phoneCtrl_r11.errors["required"])("ngIfElse", phoneInvalid_r12);
  }
}
function AddEmployee_div_25_ng_container_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_68_p_1_Template, 4, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const phoneCtrl_r11 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (phoneCtrl_r11.touched || phoneCtrl_r11.dirty) && phoneCtrl_r11.errors);
  }
}
function AddEmployee_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 31)(2, "div", 32)(3, "div", 33);
    \u0275\u0275element(4, "img", 34);
    \u0275\u0275elementStart(5, "label", 35);
    \u0275\u0275element(6, "input", 36);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(7, "div", 37)(8, "div", 38)(9, "label", 39);
    \u0275\u0275text(10, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 40);
    \u0275\u0275template(12, AddEmployee_div_25_ng_container_12_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 38)(14, "label", 39);
    \u0275\u0275text(15, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 41);
    \u0275\u0275template(17, AddEmployee_div_25_ng_container_17_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 37)(19, "div", 38)(20, "label", 39);
    \u0275\u0275text(21, "Department/Team");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 42);
    \u0275\u0275template(23, AddEmployee_div_25_ng_container_23_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 38)(25, "label", 39);
    \u0275\u0275text(26, "Designation/Job Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "input", 43);
    \u0275\u0275template(28, AddEmployee_div_25_ng_container_28_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 37)(30, "div", 44)(31, "label", 39);
    \u0275\u0275text(32, "Date of Joining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-form-field", 45);
    \u0275\u0275element(34, "input", 46)(35, "mat-datepicker-toggle", 47)(36, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 48)(39, "label", 39);
    \u0275\u0275text(40, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "select", 49)(42, "option", 50);
    \u0275\u0275text(43, "Select type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "option");
    \u0275\u0275text(45, "Full-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "option");
    \u0275\u0275text(47, "Part-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "option");
    \u0275\u0275text(49, "Contract");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "option");
    \u0275\u0275text(51, "Intern");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(52, AddEmployee_div_25_ng_container_52_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 37)(54, "div", 51)(55, "label", 39);
    \u0275\u0275text(56, "Assigning Manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "select", 52)(58, "option", 53);
    \u0275\u0275text(59, "Select a manager");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(60, "div", 54)(61, "h5");
    \u0275\u0275text(62, "Personal Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 55)(64, "div", 56)(65, "label", 39);
    \u0275\u0275text(66, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "input", 57);
    \u0275\u0275listener("keypress", function AddEmployee_div_25_Template_input_keypress_67_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.allowOnlyNumbers($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(68, AddEmployee_div_25_ng_container_68_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 58)(70, "label", 39);
    \u0275\u0275text(71, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "mat-form-field", 45);
    \u0275\u0275element(73, "input", 59)(74, "mat-datepicker-toggle", 47)(75, "mat-datepicker", null, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "div", 37)(78, "div", 60)(79, "label", 39);
    \u0275\u0275text(80, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "select", 61)(82, "option", 53);
    \u0275\u0275text(83, "Select gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "option");
    \u0275\u0275text(85, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "option");
    \u0275\u0275text(87, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "option");
    \u0275\u0275text(89, "Other");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(90, "div", 60)(91, "label", 39);
    \u0275\u0275text(92, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "select", 62)(94, "option", 53);
    \u0275\u0275text(95, "Select blood group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "option");
    \u0275\u0275text(97, "A+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "option");
    \u0275\u0275text(99, "A-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "option");
    \u0275\u0275text(101, "B+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "option");
    \u0275\u0275text(103, "B-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "option");
    \u0275\u0275text(105, "AB+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "option");
    \u0275\u0275text(107, "AB-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "option");
    \u0275\u0275text(109, "O+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "option");
    \u0275\u0275text(111, "O-");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(112, "div", 63)(113, "div", 64)(114, "label", 39);
    \u0275\u0275text(115, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(116, "textarea", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(117, "div", 37)(118, "div", 66)(119, "label", 39);
    \u0275\u0275text(120, "Work Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(121, "input", 67);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    let tmp_16_0;
    let tmp_22_0;
    let tmp_24_0;
    const picker1_r13 = \u0275\u0275reference(37);
    const picker2_r14 = \u0275\u0275reference(76);
    const ctx_r9 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. John Doe" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("name"));
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. john.doe@email.com" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("email"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. Engineering" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("department"));
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. Software Engineer" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("designation"));
    \u0275\u0275advance(6);
    \u0275\u0275property("matDatepicker", picker1_r13);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker1_r13);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(25, _c0, !((tmp_13_0 = ctx_r9.employeeForm.get("type")) == null ? null : tmp_13_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select type" : null);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("type"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(27, _c0, !((tmp_16_0 = ctx_r9.employeeForm.get("assigning_manager")) == null ? null : tmp_16_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select a manager" : null);
    \u0275\u0275advance(10);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 9876543210" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("phone_number"));
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", picker2_r14);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker2_r14);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(29, _c0, !((tmp_22_0 = ctx_r9.employeeForm.get("gender")) == null ? null : tmp_22_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select gender" : null);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(31, _c0, !((tmp_24_0 = ctx_r9.employeeForm.get("bloodgroup")) == null ? null : tmp_24_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select blood group" : null);
    \u0275\u0275advance(23);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 123 Main St, City, State" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. Mumbai" : "");
  }
}
function AddEmployee_div_26_ng_container_10_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Aadhaar number is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_10_p_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Aadhaar number must be exactly 12 digits");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_10_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_10_p_1_span_1_Template, 2, 0, "span", 22)(2, AddEmployee_div_26_ng_container_10_p_1_span_2_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const aadhaarCtrl_r16 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", aadhaarCtrl_r16.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", aadhaarCtrl_r16.errors["invalidAadhaar"]);
  }
}
function AddEmployee_div_26_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_10_p_1_Template, 3, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const aadhaarCtrl_r16 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (aadhaarCtrl_r16.touched || aadhaarCtrl_r16.dirty) && aadhaarCtrl_r16.errors);
  }
}
function AddEmployee_div_26_ng_container_17_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "PAN number is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_17_p_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "PAN number must be in format: ABCDE1234F (5 letters + 4 digits + 1 letter)");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_17_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_17_p_1_span_1_Template, 2, 0, "span", 22)(2, AddEmployee_div_26_ng_container_17_p_1_span_2_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const panCtrl_r17 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", panCtrl_r17.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", panCtrl_r17.errors["invalidPan"]);
  }
}
function AddEmployee_div_26_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_17_p_1_Template, 3, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const panCtrl_r17 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (panCtrl_r17.touched || panCtrl_r17.dirty) && panCtrl_r17.errors);
  }
}
function AddEmployee_div_26_ng_container_28_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Account holder name is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_28_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_28_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const accountHolderCtrl_r18 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", accountHolderCtrl_r18.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_28_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const accountHolderCtrl_r18 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (accountHolderCtrl_r18.touched || accountHolderCtrl_r18.dirty) && accountHolderCtrl_r18.errors);
  }
}
function AddEmployee_div_26_ng_container_35_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Bank name is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_35_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_35_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bankNameCtrl_r19 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", bankNameCtrl_r19.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_35_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const bankNameCtrl_r19 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (bankNameCtrl_r19.touched || bankNameCtrl_r19.dirty) && bankNameCtrl_r19.errors);
  }
}
function AddEmployee_div_26_ng_container_42_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Account number is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_42_p_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Account number must contain only digits (maximum 18 digits)");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_42_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_42_p_1_span_1_Template, 2, 0, "span", 22)(2, AddEmployee_div_26_ng_container_42_p_1_span_2_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const accountNumberCtrl_r20 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", accountNumberCtrl_r20.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", accountNumberCtrl_r20.errors["invalidAccountNumber"]);
  }
}
function AddEmployee_div_26_ng_container_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_42_p_1_Template, 3, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const accountNumberCtrl_r20 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (accountNumberCtrl_r20.touched || accountNumberCtrl_r20.dirty) && accountNumberCtrl_r20.errors);
  }
}
function AddEmployee_div_26_ng_container_49_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "IFSC code is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_49_p_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "IFSC code must be in format: AAAA0BBBBBB (4 letters + 0 + 6 alphanumeric)");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_49_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_49_p_1_span_1_Template, 2, 0, "span", 22)(2, AddEmployee_div_26_ng_container_49_p_1_span_2_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ifscCtrl_r21 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ifscCtrl_r21.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ifscCtrl_r21.errors["invalidIfsc"]);
  }
}
function AddEmployee_div_26_ng_container_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_49_p_1_Template, 3, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ifscCtrl_r21 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ifscCtrl_r21.touched || ifscCtrl_r21.dirty) && ifscCtrl_r21.errors);
  }
}
function AddEmployee_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 72)(2, "h5", 73);
    \u0275\u0275text(3, "Financial & Compliance Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 37)(5, "div", 74)(6, "label");
    \u0275\u0275text(7, "Aadhaar Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div")(9, "input", 75);
    \u0275\u0275listener("keypress", function AddEmployee_div_26_Template_input_keypress_9_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.allowOnlyNumbers($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AddEmployee_div_26_ng_container_10_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 37)(12, "div", 74)(13, "label");
    \u0275\u0275text(14, "PAN Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div")(16, "input", 76);
    \u0275\u0275listener("keypress", function AddEmployee_div_26_Template_input_keypress_16_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.allowPanInput($event));
    })("input", function AddEmployee_div_26_Template_input_input_16_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.onPanInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, AddEmployee_div_26_ng_container_17_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 77)(19, "h5", 73);
    \u0275\u0275text(20, "Bank Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 78)(22, "div", 37)(23, "div", 74)(24, "label");
    \u0275\u0275text(25, "Account Holder Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div");
    \u0275\u0275element(27, "input", 79);
    \u0275\u0275template(28, AddEmployee_div_26_ng_container_28_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 37)(30, "div", 74)(31, "label");
    \u0275\u0275text(32, "Bank Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div");
    \u0275\u0275element(34, "input", 80);
    \u0275\u0275template(35, AddEmployee_div_26_ng_container_35_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 37)(37, "div", 74)(38, "label");
    \u0275\u0275text(39, "Account Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div")(41, "input", 81);
    \u0275\u0275listener("keypress", function AddEmployee_div_26_Template_input_keypress_41_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.allowAccountNumberInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(42, AddEmployee_div_26_ng_container_42_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "div", 37)(44, "div", 74)(45, "label");
    \u0275\u0275text(46, "IFSC Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div")(48, "input", 82);
    \u0275\u0275listener("keypress", function AddEmployee_div_26_Template_input_keypress_48_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.allowIfscInput($event));
    })("input", function AddEmployee_div_26_Template_input_input_48_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.onIfscInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(49, AddEmployee_div_26_ng_container_49_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 1234 5678 9012" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("aadhaar"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. ABCDE1234F" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("pan"));
    \u0275\u0275advance(10);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. John Doe" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("accountHolder"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. HDFC Bank" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("bankName"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 1234567890" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("accountNumber"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. HDFC0001234" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("ifsc"));
  }
}
function AddEmployee_button_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 83);
    \u0275\u0275listener("click", function AddEmployee_button_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.prevStep());
    });
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 84);
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 85);
    \u0275\u0275listener("click", function AddEmployee_button_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.nextStep());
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
  employeeChanged = new EventEmitter();
  step = 1;
  employeeForm;
  user_id = 0;
  loading = false;
  empData = null;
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
      status: ["Inactive", Validators.required],
      designation: ["", Validators.required],
      department: ["", Validators.required],
      type: ["", Validators.required],
      joining_date: [""],
      phone_number: ["", [Validators.required, this.phoneNumberValidator]],
      dob: [""],
      gender: [""],
      bloodgroup: [""],
      address: [""],
      work_location: [""],
      assigning_manager: [""],
      aadhaar: ["", [Validators.required, this.aadhaarValidator]],
      pan: ["", [Validators.required, this.panValidator]],
      accountHolder: ["", Validators.required],
      bankName: ["", Validators.required],
      accountNumber: ["", [Validators.required, this.accountNumberValidator]],
      ifsc: ["", [Validators.required, this.ifscValidator]],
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
  aadhaarValidator(control) {
    const value = control.value;
    if (value && !/^[0-9]{12}$/.test(value)) {
      return { invalidAadhaar: true };
    }
    return null;
  }
  panValidator(control) {
    const value = control.value;
    if (value && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) {
      return { invalidPan: true };
    }
    return null;
  }
  accountNumberValidator(control) {
    const value = control.value;
    if (value && !/^[0-9]{1,18}$/.test(value)) {
      return { invalidAccountNumber: true };
    }
    return null;
  }
  ifscValidator(control) {
    const value = control.value;
    if (value && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(value)) {
      return { invalidIfsc: true };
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
    const fieldsToTouch = [
      "name",
      "email",
      "phone_number",
      "status",
      "designation",
      "department",
      "type"
    ];
    fieldsToTouch.forEach((field) => {
      this.employeeForm.get(field)?.markAsTouched();
      this.employeeForm.get(field)?.updateValueAndValidity();
    });
    if (this.employeeForm.get("name")?.invalid || this.employeeForm.get("email")?.invalid || this.employeeForm.get("phone_number")?.invalid || this.employeeForm.get("status")?.invalid || this.employeeForm.get("designation")?.invalid || this.employeeForm.get("department")?.invalid || this.employeeForm.get("type")?.invalid) {
      return;
    }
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
            this.employeeChanged.emit();
          } else {
            this.toastr.error(this.fetchResource.error()?.message || "Failed to update employee details", "Error");
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error) {
          this.toastr.error(this.fetchResource.error()?.message || "Failed to update employee details", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        } finally {
          if (this.loading) {
            this.loading = false;
            this.cdr.detectChanges();
          }
        }
      } else if (this.mode === "add") {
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
            this.employeeChanged.emit();
          } else {
            this.toastr.error(this.fetchResource.error()?.message || "Failed to add employee", "Error");
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error) {
          this.toastr.error(this.fetchResource.error()?.message || "Failed to add employee", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        } finally {
          if (this.loading) {
            this.loading = false;
            this.cdr.detectChanges();
          }
        }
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
      const fieldsToTouch = [
        "aadhaar",
        "pan",
        "accountHolder",
        "bankName",
        "accountNumber",
        "ifsc"
      ];
      fieldsToTouch.forEach((field) => {
        this.employeeForm.get(field)?.markAsTouched();
        this.employeeForm.get(field)?.updateValueAndValidity();
      });
      if (this.employeeForm.get("aadhaar")?.invalid || this.employeeForm.get("pan")?.invalid || this.employeeForm.get("accountHolder")?.invalid || this.employeeForm.get("bankName")?.invalid || this.employeeForm.get("accountNumber")?.invalid || this.employeeForm.get("ifsc")?.invalid) {
        return;
      }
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
          this.employeeChanged.emit();
          this.close.emit();
        } else {
          this.toastr.error(this.fetchResource.error()?.message, "Error");
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch((error) => {
        this.toastr.error(this.fetchResource.error()?.message || "Failed to save financial details", "Error");
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else if (this.mode === "edit" && this.step === 2) {
      const fieldsToTouch = [
        "aadhaar",
        "pan",
        "accountHolder",
        "bankName",
        "accountNumber",
        "ifsc"
      ];
      fieldsToTouch.forEach((field) => {
        this.employeeForm.get(field)?.markAsTouched();
        this.employeeForm.get(field)?.updateValueAndValidity();
      });
      if (this.employeeForm.get("aadhaar")?.invalid || this.employeeForm.get("pan")?.invalid || this.employeeForm.get("accountHolder")?.invalid || this.employeeForm.get("bankName")?.invalid || this.employeeForm.get("accountNumber")?.invalid || this.employeeForm.get("ifsc")?.invalid) {
        return;
      }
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
      if (this.employeeData.data === null || this.employeeData.data === void 0) {
        this.fetchResource.fetch(this.employeeService.addFinancials(dataToSend)).then((result) => {
          if (result) {
            this.toastr.success("Financial details saved successfully", "Success");
            this.employeeChanged.emit();
            this.close.emit();
          } else {
            this.toastr.error(this.fetchResource.error()?.message, "Error");
          }
          this.loading = false;
          this.cdr.detectChanges();
        }).catch((error) => {
          this.toastr.error(this.fetchResource.error()?.message || "Failed to save financial details", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        });
      } else {
        this.fetchResource.fetch(this.employeeService.updateFinancials(dataToSend)).then((result) => {
          if (result) {
            this.toastr.success("Financial details updated successfully", "Success");
            this.employeeChanged.emit();
            this.close.emit();
          } else {
            this.toastr.error(this.fetchResource.error()?.message, "Error");
          }
          this.loading = false;
          this.cdr.detectChanges();
        }).catch((error) => {
          this.toastr.error(this.fetchResource.error()?.message || "Failed to update financial details", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    } else {
      this.close.emit();
    }
  }
  allowOnlyNumbers(event) {
    const charCode = event.charCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
  allowPanInput(event) {
    const input = event.target;
    const position = input.selectionStart || 0;
    const charCode = event.charCode;
    if (event.keyCode === 8 || event.keyCode === 46 || event.keyCode === 37 || event.keyCode === 39) {
      return;
    }
    if (position >= 0 && position <= 4) {
      if ((charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) {
        event.preventDefault();
      }
    } else if (position >= 5 && position <= 8) {
      if (charCode < 48 || charCode > 57) {
        event.preventDefault();
      }
    } else if (position === 9) {
      if ((charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) {
        event.preventDefault();
      }
    } else if (position >= 10) {
      event.preventDefault();
    }
  }
  allowAccountNumberInput(event) {
    const input = event.target;
    const value = input.value;
    const charCode = event.charCode;
    if (event.keyCode === 8 || event.keyCode === 46 || event.keyCode === 37 || event.keyCode === 39) {
      return;
    }
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
    if (value.length >= 18) {
      event.preventDefault();
    }
  }
  allowIfscInput(event) {
    const input = event.target;
    const position = input.selectionStart || 0;
    const charCode = event.charCode;
    if (event.keyCode === 8 || event.keyCode === 46 || event.keyCode === 37 || event.keyCode === 39) {
      return;
    }
    if (position >= 0 && position <= 3) {
      if ((charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) {
        event.preventDefault();
      }
    } else if (position === 4) {
      if (charCode !== 48) {
        event.preventDefault();
      }
    } else if (position >= 5 && position <= 10) {
      if ((charCode < 48 || charCode > 57) && (charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) {
        event.preventDefault();
      }
    } else if (position >= 11) {
      event.preventDefault();
    }
  }
  onPanInput(event) {
    const input = event.target;
    const panControl = this.employeeForm.get("pan");
    if (panControl) {
      const upperValue = input.value.toUpperCase();
      panControl.setValue(upperValue);
      panControl.markAsTouched();
      panControl.updateValueAndValidity();
      setTimeout(() => {
        panControl.updateValueAndValidity();
        this.cdr.detectChanges();
      }, 0);
    }
  }
  onIfscInput(event) {
    const input = event.target;
    const ifscControl = this.employeeForm.get("ifsc");
    if (ifscControl) {
      const upperValue = input.value.toUpperCase();
      ifscControl.setValue(upperValue);
      ifscControl.markAsTouched();
      ifscControl.updateValueAndValidity();
      setTimeout(() => {
        ifscControl.updateValueAndValidity();
        this.cdr.detectChanges();
      }, 0);
    }
  }
  static \u0275fac = function AddEmployee_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddEmployee)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(EmployeeManagement), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ToastrService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEmployee, selectors: [["app-add-employee"]], inputs: { open: "open", employeeData: "employeeData", mode: "mode" }, outputs: { close: "close", employeeChanged: "employeeChanged" }, features: [\u0275\u0275NgOnChangesFeature], decls: 35, vars: 22, consts: [["picker1", ""], ["picker2", ""], ["nameInvalid", ""], ["emailFormat", ""], ["emailDomain", ""], ["phoneInvalid", ""], [1, "modal-overlay"], [1, "modal-dialog"], [1, "modal-header"], [1, "modal-title", 2, "height", "10vh"], [1, "text-[#6F6C8F]", 2, "height", "10vh"], ["type", "button", 1, "close-btn", 3, "click"], [1, "stepper-wrapper"], [1, "stepper"], [1, "step-circle"], [1, "step-line-container"], [1, "step-line-left"], [1, "step-line-right"], [1, "step-labels"], [1, "modal-content"], [1, "overflow-y-auto", "AddEmpForm", 3, "ngSubmit", "formGroup"], ["style", "margin-right: 5%;", 4, "ngIf"], [4, "ngIf"], [1, "modal-footer"], [1, "footer-left"], ["type", "button", "style", "background-color: #f3f4f6; color: #333; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", 3, "click", 4, "ngIf"], [1, "footer-right"], ["type", "button", "onmouseover", "this.style.backgroundColor='#b91c1c'", "onmouseout", "this.style.backgroundColor='#ef4444'", 2, "background-color", "#ef4444", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 4, "ngIf"], ["type", "button", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 3, "click", 4, "ngIf"], [2, "margin-right", "5%"], [1, "profile-upload-row"], [1, "profile-upload"], [1, "profile-img-placeholder", "h-[20vh]", "relative"], ["src", "assets/images/GroupAddEmp.svg", "alt", "Add Employee", 1, "profile-svg", 2, "width", "60%", "height", "75%", "display", "block", "margin", "2% auto"], [1, "profile-upload-label"], ["type", "file", 2, "display", "none"], [1, "form-row"], [1, "form-group"], [1, "label-name", "font-medium"], ["formControlName", "name", 3, "placeholder"], ["formControlName", "email", 3, "placeholder"], ["formControlName", "department", 3, "placeholder"], ["formControlName", "designation", 3, "placeholder"], [1, "form-group", 2, "width", "48%", "height", "12vh"], ["appearance", "outline", 2, "width", "100%"], ["type", "text", "matInput", "", "formControlName", "joining_date", "placeholder", "dd-mm-yyyy", "readonly", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "form-group", "flex", "flex-col", 2, "width", "48%", "height", "12vh"], ["formControlName", "type", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], ["value", "", "disabled", "", "hidden", ""], [1, "form-group", "flex", "flex-col", 2, "width", "100%", "height", "12vh"], ["formControlName", "assigning_manager", 2, "padding-top", "2%", "padding-bottom", "2%", 3, "ngClass"], ["value", "", "disabled", "", "selected", "", "hidden", ""], [1, "section-label", "py-3"], [1, "form-row", 2, "margin-bottom", "2%"], [1, "form-group", 2, "width", "48%"], ["type", "text", "inputmode", "numeric", "pattern", "[0-9]*", "formControlName", "phone_number", 3, "keypress", "placeholder"], [1, "form-group", "flex", "flex-col", "dob", 2, "width", "48%", "height", "12vh"], ["type", "text", "matInput", "", "formControlName", "dob", "placeholder", "dd-mm-yyyy", "readonly", "", 3, "matDatepicker"], [1, "form-group", "flex", "flex-col", 2, "width", "48%"], ["formControlName", "gender", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], ["formControlName", "bloodgroup", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], [1, "form-row", "textArea"], [1, "form-group", "flex", "flex-col", "w-[100%]", 2, "height", "20vh", "gap", "7%"], ["formControlName", "address", 2, "padding", "8px 12px", "height", "20vh", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "placeholder"], [1, "form-group", "flex", "flex-col", 2, "width", "100%"], ["formControlName", "work_location", 3, "placeholder"], ["class", "text-red-500 text-sm", "style", "margin-top: 0px; margin-bottom: 0%;", 4, "ngIf"], [1, "text-red-500", "text-sm", 2, "margin-top", "0px", "margin-bottom", "0%"], [4, "ngIf", "ngIfElse"], ["class", "text-red-500 text-sm ", "style", "margin-top: 0px; margin-bottom: 0%;", 4, "ngIf"], [1, "section-label", "pt-4"], [1, ""], [1, "form-group", "w-full", "font-semibold", 2, "height", "11vh"], ["formControlName", "aadhaar", "maxlength", "12", "inputmode", "numeric", "pattern", "[0-9]*", 3, "keypress", "placeholder"], ["formControlName", "pan", "maxlength", "10", 2, "text-transform", "uppercase", 3, "keypress", "input", "placeholder"], [1, "section-label", "py-2"], [1, "bank-details-box", 2, "border", "1px solid #ddd", "border-radius", "6px", "padding", "16px", "margin-bottom", "16px"], ["formControlName", "accountHolder", 3, "placeholder"], ["formControlName", "bankName", 3, "placeholder"], ["formControlName", "accountNumber", "maxlength", "18", "inputmode", "numeric", "pattern", "[0-9]*", 3, "keypress", "placeholder"], ["formControlName", "ifsc", "maxlength", "11", 2, "text-transform", "uppercase", 3, "keypress", "input", "placeholder"], ["type", "button", 2, "background-color", "#f3f4f6", "color", "#333", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s"], ["type", "button", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"]], template: function AddEmployee_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 10);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 11);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_7_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(8, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 12)(10, "div", 13)(11, "div", 14);
      \u0275\u0275text(12, "1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 15);
      \u0275\u0275element(14, "div", 16)(15, "div", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 14);
      \u0275\u0275text(17, "2");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 18)(19, "span");
      \u0275\u0275text(20, "Employee Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span");
      \u0275\u0275text(22, "Financial & Compliance");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 19)(24, "form", 20);
      \u0275\u0275listener("ngSubmit", function AddEmployee_Template_form_ngSubmit_24_listener() {
        return ctx.onSave();
      });
      \u0275\u0275template(25, AddEmployee_div_25_Template, 122, 33, "div", 21)(26, AddEmployee_div_26_Template, 50, 12, "div", 22);
      \u0275\u0275elementStart(27, "div", 23)(28, "div", 24);
      \u0275\u0275template(29, AddEmployee_button_29_Template, 2, 0, "button", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 26)(31, "button", 27);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_31_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(32, "Cancel");
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, AddEmployee_button_33_Template, 2, 0, "button", 28)(34, AddEmployee_button_34_Template, 2, 0, "button", 29);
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
  }, dependencies: [CommonModule, NgClass, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, PatternValidator, FormGroupDirective, FormControlName, MatDatepickerModule, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, MatFormFieldModule, MatFormField, MatSuffix, MatInputModule, MatInput, MatNativeDateModule, MatSelectModule], styles: [`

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
  gap: 5%;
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
  padding-bottom: 11%;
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
@media (max-height: 650px) {
  .stepper[_ngcontent-%COMP%]   .step-circle[_ngcontent-%COMP%] {
    width: 35px;
    height: 30px;
  }
  .modal-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
    font-size: large;
    height: 13vh !important;
  }
  .modal-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
    font-size: small;
  }
  .close-btn[_ngcontent-%COMP%] {
    font-size: larger;
  }
  .step-labels[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
    font-size: small;
  }
}
/*# sourceMappingURL=add-employee.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddEmployee, [{
    type: Component,
    args: [{ selector: "app-add-employee", standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatNativeDateModule, MatSelectModule], template: `<div class="modal-overlay">\r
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
              <input formControlName="name" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" />\r
              <ng-container *ngIf="employeeForm.get('name') as nameCtrl">\r
                <p *ngIf="(nameCtrl.touched || nameCtrl.dirty) && nameCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="nameCtrl.errors['required']; else nameInvalid">\r
                    Name is required.\r
                  </span>\r
                  <ng-template #nameInvalid>\r
                    <span *ngIf="nameCtrl.errors['invalidFullName']">\r
                      Please enter a valid full name\r
                    </span>\r
                  </ng-template>\r
                </p>\r
              </ng-container>\r
            </div>\r
            <div class="form-group">\r
              <label class="label-name font-medium">Email Address</label>\r
              <input formControlName="email" [placeholder]="mode === 'add' ? 'e.g. john.doe@email.com' : ''" />\r
              <ng-container *ngIf="employeeForm.get('email') as emailCtrl">\r
                <p *ngIf="(emailCtrl.touched || emailCtrl.dirty) && emailCtrl.errors" class="text-red-500 text-sm "style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="emailCtrl.errors['required']; else emailFormat">\r
                    Email is required\r
                  </span>\r
                  <ng-template #emailFormat>\r
                    <span *ngIf="emailCtrl.errors['email']; else emailDomain">\r
                      Invalid email format\r
                    </span>\r
                    <ng-template #emailDomain>\r
                      <span *ngIf="emailCtrl.errors['acelucidDomain']">\r
                        Email must end with &#64;acelucid.com.\r
                      </span>\r
                    </ng-template>\r
                  </ng-template>\r
                </p>\r
              </ng-container>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label class="label-name font-medium">Department/Team</label>\r
              <input formControlName="department" [placeholder]="mode === 'add' ? 'e.g. Engineering' : ''" />\r
              <ng-container *ngIf="employeeForm.get('department') as departmentCtrl">\r
                <p *ngIf="(departmentCtrl.touched || departmentCtrl.dirty) && departmentCtrl.errors?.['required']" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">Department is required</p>\r
              </ng-container>\r
            </div>\r
            <div class="form-group">\r
              <label class="label-name font-medium">Designation/Job Title</label>\r
              <input formControlName="designation" [placeholder]="mode === 'add' ? 'e.g. Software Engineer' : ''" />\r
              <ng-container *ngIf="employeeForm.get('designation') as designationCtrl">\r
                <p *ngIf="(designationCtrl.touched || designationCtrl.dirty) && designationCtrl.errors?.['required']" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">Designation is required</p>\r
              </ng-container>\r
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
            <div class="form-group flex flex-col" style="width: 48%; height: 12vh;">\r
              <label class="label-name font-medium">Employment Type</label>\r
              <select formControlName="type" [ngClass]="{'placeholder': !employeeForm.get('type')?.value}" [attr.placeholder]="mode === 'add' ? 'Select type' : null" style="padding-top: 3%;padding-bottom: 3%;">\r
                <option value="" disabled hidden>Select type</option>\r
                <option>Full-time</option>\r
                <option>Part-time</option>\r
                <option>Contract</option>\r
                <option>Intern</option>\r
              </select>\r
              <ng-container *ngIf="employeeForm.get('type') as typeCtrl">\r
                <p *ngIf="(typeCtrl.touched || typeCtrl.dirty) && typeCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="typeCtrl.errors['required']">Employment type is required</span>\r
                </p>\r
              </ng-container>\r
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
              <input\r
                type="text"\r
                inputmode="numeric"\r
                pattern="[0-9]*"\r
                formControlName="phone_number"\r
                [placeholder]="mode === 'add' ? 'e.g. 9876543210' : ''"\r
                (keypress)="allowOnlyNumbers($event)"\r
              />\r
              <ng-container *ngIf="employeeForm.get('phone_number') as phoneCtrl">\r
                <p *ngIf="(phoneCtrl.touched || phoneCtrl.dirty) && phoneCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="phoneCtrl.errors['required']; else phoneInvalid">\r
                    Phone number is required.\r
                  </span>\r
                  <ng-template #phoneInvalid>\r
                    <span *ngIf="phoneCtrl.errors['invalidPhoneNumber']">\r
                      Invalid phone number\r
                    </span>\r
                  </ng-template>\r
                </p>\r
              </ng-container>\r
            </div>\r
            <div class="form-group flex flex-col dob" style="width: 48%; height: 12vh;">\r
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
          <div class="form-row textArea">\r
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
            <div class="form-group w-full font-semibold" style="height: 11vh;">\r
              <label>Aadhaar Number</label>\r
              <div>\r
                <input \r
                  formControlName="aadhaar" \r
                  [placeholder]="mode === 'add' ? 'e.g. 1234 5678 9012' : ''" \r
                  (keypress)="allowOnlyNumbers($event)"\r
                  maxlength="12"\r
                  inputmode="numeric"\r
                  pattern="[0-9]*"\r
                />\r
                <ng-container *ngIf="employeeForm.get('aadhaar') as aadhaarCtrl">\r
                  <p *ngIf="(aadhaarCtrl.touched || aadhaarCtrl.dirty) && aadhaarCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                    <span *ngIf="aadhaarCtrl.errors['required']">Aadhaar number is required</span>\r
                    <span *ngIf="aadhaarCtrl.errors['invalidAadhaar']">Aadhaar number must be exactly 12 digits</span>\r
                  </p>\r
                </ng-container>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group w-full font-semibold" style="height: 11vh;">\r
              <label>PAN Number</label>\r
                             <div>\r
                                   <input \r
                    formControlName="pan" \r
                    [placeholder]="mode === 'add' ? 'e.g. ABCDE1234F' : ''" \r
                    (keypress)="allowPanInput($event)"\r
                    (input)="onPanInput($event)"\r
                    maxlength="10"\r
                    style="text-transform: uppercase;"\r
                  />\r
                 <ng-container *ngIf="employeeForm.get('pan') as panCtrl">\r
                   <p *ngIf="(panCtrl.touched || panCtrl.dirty) && panCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                     <span *ngIf="panCtrl.errors['required']">PAN number is required</span>\r
                     <span *ngIf="panCtrl.errors['invalidPan']">PAN number must be in format: ABCDE1234F (5 letters + 4 digits + 1 letter)</span>\r
                   </p>\r
                 </ng-container>\r
               </div>\r
            </div>\r
          </div>\r
          <div class="section-label py-2"><h5 class="">Bank Details</h5></div>\r
          <div class="bank-details-box" style="border: 1px solid #ddd; border-radius: 6px; padding: 16px; margin-bottom: 16px;">\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>Account Holder Name</label>\r
                <div>\r
                  <input formControlName="accountHolder" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" />\r
                  <ng-container *ngIf="employeeForm.get('accountHolder') as accountHolderCtrl">\r
                    <p *ngIf="(accountHolderCtrl.touched || accountHolderCtrl.dirty) && accountHolderCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                      <span *ngIf="accountHolderCtrl.errors['required']">Account holder name is required</span>\r
                    </p>\r
                  </ng-container>\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>Bank Name</label>\r
                <div>\r
                  <input formControlName="bankName" [placeholder]="mode === 'add' ? 'e.g. HDFC Bank' : ''" />\r
                  <ng-container *ngIf="employeeForm.get('bankName') as bankNameCtrl">\r
                    <p *ngIf="(bankNameCtrl.touched || bankNameCtrl.dirty) && bankNameCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                      <span *ngIf="bankNameCtrl.errors['required']">Bank name is required</span>\r
                    </p>\r
                  </ng-container>\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>Account Number</label>\r
                               <div>\r
                 <input \r
                   formControlName="accountNumber" \r
                   [placeholder]="mode === 'add' ? 'e.g. 1234567890' : ''" \r
                   (keypress)="allowAccountNumberInput($event)"\r
                   maxlength="18"\r
                   inputmode="numeric"\r
                   pattern="[0-9]*"\r
                 />\r
                 <ng-container *ngIf="employeeForm.get('accountNumber') as accountNumberCtrl">\r
                   <p *ngIf="(accountNumberCtrl.touched || accountNumberCtrl.dirty) && accountNumberCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                     <span *ngIf="accountNumberCtrl.errors['required']">Account number is required</span>\r
                     <span *ngIf="accountNumberCtrl.errors['invalidAccountNumber']">Account number must contain only digits (maximum 18 digits)</span>\r
                   </p>\r
                 </ng-container>\r
               </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>IFSC Code</label>\r
                               <div>\r
                                   <input \r
                    formControlName="ifsc" \r
                    [placeholder]="mode === 'add' ? 'e.g. HDFC0001234' : ''" \r
                    (keypress)="allowIfscInput($event)"\r
                    (input)="onIfscInput($event)"\r
                    maxlength="11"\r
                    style="text-transform: uppercase;"\r
                  />\r
                 <ng-container *ngIf="employeeForm.get('ifsc') as ifscCtrl">\r
                   <p *ngIf="(ifscCtrl.touched || ifscCtrl.dirty) && ifscCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                     <span *ngIf="ifscCtrl.errors['required']">IFSC code is required</span>\r
                     <span *ngIf="ifscCtrl.errors['invalidIfsc']">IFSC code must be in format: AAAA0BBBBBB (4 letters + 0 + 6 alphanumeric)</span>\r
                   </p>\r
                 </ng-container>\r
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
  gap: 5%;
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
  padding-bottom: 11%;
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
@media (max-height: 650px) {
  .stepper .step-circle {
    width: 35px;
    height: 30px;
  }
  .modal-header span {
    font-size: large;
    height: 13vh !important;
  }
  .modal-header p {
    font-size: small;
  }
  .close-btn {
    font-size: larger;
  }
  .step-labels span {
    font-size: small;
  }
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
  }], employeeChanged: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEmployee, { className: "AddEmployee", filePath: "src/components/employee-management/add-employee/add-employee.ts", lineNumber: 21 });
})();

export {
  AddEmployee
};
//# sourceMappingURL=chunk-SOJWM65T.js.map
