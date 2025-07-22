import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { EmployeeManagement as EmployeeService } from '../../../shared/services/core-services/employee-management';
import { ToastrService } from 'ngx-toastr';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatNativeDateModule, MatSelectModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee implements OnInit, OnChanges {
  @Input() open: boolean = false;
  @Input() employeeData: any = null;
  @Input() mode: 'add' | 'edit' = 'add';
  @Output() close = new EventEmitter<void>();
  @Output() employeeChanged = new EventEmitter<void>();

  step: number = 1;
  employeeForm: FormGroup;
  user_id:  number = 0;
  loading: boolean = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private fetchResource: FetchResource,
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService
  ) {
    this.employeeForm = this.fb.group({
      id: [''],
      name: ['', [Validators.required, this.fullNameValidator]],
      email: ['', [Validators.required, Validators.email, this.acelucidEmailValidator]],
      google_id: [''],
      email_verified_at: [''],
      employee_id: [''],
      status: ['Inactive', Validators.required],
      designation: ['', Validators.required],
      department: ['', Validators.required],
      type: ['', Validators.required],
      joining_date: [''],
      phone_number: ['', [Validators.required, this.phoneNumberValidator]],
      dob: [''],
      gender: [''],
      bloodgroup: [''],
      address: [''],
      work_location: [''],
      assigning_manager: [''],
      aadhaar: ['', Validators.required],
      pan: ['', Validators.required],
      accountHolder: ['', Validators.required],
      bankName: ['', Validators.required],
      accountNumber: ['', Validators.required],
      ifsc: ['', Validators.required],
      created_at: [''],
      updated_at: ['']
    });
  }

  acelucidEmailValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && !value.endsWith('@acelucid.com')) {
      return { acelucidDomain: true };
    }
    return null;
  }

  fullNameValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && /[^a-zA-Z.\s]/.test(value)) {
      return { invalidFullName: true };
    }
    return null;
  }

  phoneNumberValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && (!/^[0-9]{10}$/.test(value))) {
      return { invalidPhoneNumber: true };
    }
    return null;
  }

  ngOnInit() {
    if (this.employeeData) {
      this.user_id = this.employeeData.id;
      const patchData = { ...this.employeeData };
      ['gender', 'assigning_manager', 'type'].forEach(field => {
        if (patchData[field] && typeof patchData[field] === 'string') {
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

  ngOnChanges(changes: SimpleChanges) {
    if (changes['employeeData'] && changes['employeeData'].currentValue) {
      this.employeeForm.patchValue(changes['employeeData'].currentValue);
    }
  }

  async nextStep() {
    const fieldsToTouch = [
      'name',
      'email',
      'phone_number',
      'status',
      'designation',
      'department',
      'type' 
    ];
    fieldsToTouch.forEach(field => {
      this.employeeForm.get(field)?.markAsTouched();
      this.employeeForm.get(field)?.updateValueAndValidity();
    });

    if (
      this.employeeForm.get('name')?.invalid ||
      this.employeeForm.get('email')?.invalid ||
      this.employeeForm.get('phone_number')?.invalid ||
      this.employeeForm.get('status')?.invalid ||
      this.employeeForm.get('designation')?.invalid ||
      this.employeeForm.get('department')?.invalid ||
      this.employeeForm.get('type')?.invalid 
    ) {
      return;
    }

    if (this.step < 2) {
      if (this.mode === 'edit' && this.employeeForm.value.employee_id) {
        this.loading = true;
        try {
          const dataToSend = { ...this.employeeForm.value };
          if (dataToSend.type && typeof dataToSend.type === 'string') {
            dataToSend.type = dataToSend.type.toLowerCase();
          }
          if (dataToSend.gender && typeof dataToSend.gender === 'string') {
            dataToSend.gender = dataToSend.gender.toLowerCase();
          }
          const result = await this.fetchResource.fetch<any>(
            this.employeeService.updateEmployeePersonalDetails(
              this.user_id,
              dataToSend
            )
          );
          if (result) {
            this.step++;
            this.cdr.detectChanges();
            this.employeeChanged.emit();
          } else {
            this.toastr.error('Failed to update employee details', 'Error');
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error: any) {
          this.toastr.error(error?.message || 'Failed to update employee details', 'Error');
          this.loading = false;
          this.cdr.detectChanges();
        } finally {
          if (this.loading) {
            this.loading = false;
            this.cdr.detectChanges();
          }
        }
      } else if (this.mode === 'add') {
        this.loading = true;
        try {
          const dataToSend = { ...this.employeeForm.value };
          if (dataToSend.type && typeof dataToSend.type === 'string') {
            dataToSend.type = dataToSend.type.toLowerCase();
          }
          if (dataToSend.gender && typeof dataToSend.gender === 'string') {
            dataToSend.gender = dataToSend.gender.toLowerCase();
          }
          dataToSend.status = 'active';
          const result = await this.fetchResource.fetch<any>(
            this.employeeService.addEmployee(dataToSend)
          );
          if (result) {
            this.user_id = result.employee.id;
            this.step++;
            this.cdr.detectChanges();
            this.employeeChanged.emit();
          } else {
            this.toastr.error('Failed to add employee', 'Error');
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error: any) {
          this.toastr.error(error?.message || 'Failed to add employee', 'Error');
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
  prevStep() { if (this.step > 1) this.step--; }
  onClose() {
    this.close.emit();
  }
  
  onSave() {
    if (this.mode === 'add' && this.step === 2) {
      // Mark all step 2 required fields as touched to show errors
      const fieldsToTouch = [
        'aadhaar',
        'pan',
        'accountHolder',
        'bankName',
        'accountNumber',
        'ifsc'
      ];
      fieldsToTouch.forEach(field => {
        this.employeeForm.get(field)?.markAsTouched();
        this.employeeForm.get(field)?.updateValueAndValidity();
      });
      // If any are invalid, do not proceed
      if (
        this.employeeForm.get('aadhaar')?.invalid ||
        this.employeeForm.get('pan')?.invalid ||
        this.employeeForm.get('accountHolder')?.invalid ||
        this.employeeForm.get('bankName')?.invalid ||
        this.employeeForm.get('accountNumber')?.invalid ||
        this.employeeForm.get('ifsc')?.invalid
      ) {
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
      this.fetchResource.fetch<any>(
        this.employeeService.addFinancials(dataToSend)
      ).then(result => {
        if (result) {
          this.toastr.success('Financial details saved successfully', 'Success');
          this.employeeChanged.emit();
          this.close.emit();
        } else {
          this.toastr.error('Failed to save financial details', 'Error');
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch(error => {
        this.toastr.error(error?.message || 'Failed to save financial details', 'Error');
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else if (this.mode === 'edit' && this.step === 2) {
      // Mark all step 2 required fields as touched to show errors
      const fieldsToTouch = [
        'aadhaar',
        'pan',
        'accountHolder',
        'bankName',
        'accountNumber',
        'ifsc'
      ];
      fieldsToTouch.forEach(field => {
        this.employeeForm.get(field)?.markAsTouched();
        this.employeeForm.get(field)?.updateValueAndValidity();
      });
      // If any are invalid, do not proceed
      if (
        this.employeeForm.get('aadhaar')?.invalid ||
        this.employeeForm.get('pan')?.invalid ||
        this.employeeForm.get('accountHolder')?.invalid ||
        this.employeeForm.get('bankName')?.invalid ||
        this.employeeForm.get('accountNumber')?.invalid ||
        this.employeeForm.get('ifsc')?.invalid
      ) {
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
      this.fetchResource.fetch<any>(
        this.employeeService.updateFinancials(dataToSend)
      ).then(result => {
        if (result) {
          this.toastr.success('Financial details updated successfully', 'Success');
          this.employeeChanged.emit();
          this.close.emit();
        } else {
          this.toastr.error('Failed to update financial details', 'Error');
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch(error => {
        this.toastr.error(error?.message || 'Failed to update financial details', 'Error');
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else {
      this.close.emit();
    }
  }


  allowOnlyNumbers(event: KeyboardEvent) {
    const charCode = event.charCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
}
