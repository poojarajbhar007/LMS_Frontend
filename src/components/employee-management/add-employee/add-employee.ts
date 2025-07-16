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

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatNativeDateModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee implements OnInit, OnChanges {
  @Input() open: boolean = false;
  @Input() employeeData: any = null;
  @Input() mode: 'add' | 'edit' = 'add';
  @Output() close = new EventEmitter<void>();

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
      status: ['Inactive'],
      designation: [''],
      department: [''],
      type: [''],
      joining_date: [''],
      phone_number: ['', [Validators.required, this.phoneNumberValidator]],
      dob: [''],
      gender: [''],
      bloodgroup: [''],
      address: [''],
      work_location: [''],
      assigning_manager: [''],
      aadhaar: [''],
      pan: [''],
      accountHolder: [''],
      bankName: [''],
      accountNumber: [''],
      ifsc: [''],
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
        if (this.employeeForm.get('email')?.errors?.['acelucidDomain']) {
          this.toastr.error('Invalid email', 'Error');
          return;
        }
        if (this.employeeForm.get('name')?.errors?.['invalidFullName']) {
          this.toastr.error('Invalid full name', 'Error');
          return;
        }
        if (this.employeeForm.get('phone_number')?.errors?.['invalidPhoneNumber']) {
          this.toastr.error('Invalid phone number', 'Error');
          return;
        }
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
      } else {
        this.step++;
        this.cdr.detectChanges();
      }
    }
  }
  prevStep() { if (this.step > 1) this.step--; }
  onClose() {
    this.close.emit();
  }
  
  onSave() {
    if (this.mode === 'add' && this.step === 2) {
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

  onEmailBlur() {
    const emailControl = this.employeeForm.get('email');
    if (emailControl && emailControl.errors && emailControl.errors['acelucidDomain']) {
      this.toastr.error('Invalid email', 'Invalid Email');
    }
  }

  onNameBlur() {
    const nameControl = this.employeeForm.get('name');
    if (nameControl && nameControl.errors && nameControl.errors['invalidFullName']) {
      this.toastr.error('Invalid full name', 'Invalid Name');
    }
  }

  onPhoneNumberBlur() {
    const phoneControl = this.employeeForm.get('phone_number');
    if (phoneControl && phoneControl.errors && phoneControl.errors['invalidPhoneNumber']) {
      this.toastr.error('Invalid phone number', 'Error');
    }
  }
}
