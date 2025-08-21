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
  user_id: number = 0;
  loading: boolean = false;
  empData: any = null;
  assigningmanagers: any[] = [];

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
      aadhaar: ['', [Validators.required, this.aadhaarValidator]],
      pan: ['', [Validators.required, this.panValidator]],
      accountHolder: ['', Validators.required],
      bankName: ['', Validators.required],
      accountNumber: ['', [Validators.required, this.accountNumberValidator]],
      ifsc: ['', [Validators.required, this.ifscValidator]],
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

  aadhaarValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && (!/^[0-9]{12}$/.test(value))) {
      return { invalidAadhaar: true };
    }
    return null;
  }

  panValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value))) {
      return { invalidPan: true };
    }
    return null;
  }

  accountNumberValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && (!/^[0-9]{1,18}$/.test(value))) {
      return { invalidAccountNumber: true };
    }
    return null;
  }

  ifscValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(value))) {
      return { invalidIfsc: true };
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
    this.getassigningmanagers();
  }

  async getassigningmanagers() {
    try {
      const result = await this.employeeService.getAssigningManagers().toPromise();
      if (result !== null && result !== undefined) {
        this.assigningmanagers = result.data;
        console.log(this.assigningmanagers);
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
        }
      }
    } catch (error) {
      this.toastr.error('Failed', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
        progressBar: true,
        closeButton: true
      });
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
            this.toastr.error(this.fetchResource.error()?.message || 'Failed to update employee details', 'Error', {
              timeOut: 3000,
              positionClass: 'toast-bottom-right',
              progressBar: true,
              closeButton: true
            });
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error: any) {
          this.toastr.error(this.fetchResource.error()?.message || 'Failed to update employee details', 'Error', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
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
            this.toastr.error(this.fetchResource.error()?.message || 'Failed to add employee', 'Error', {
              timeOut: 3000,
              positionClass: 'toast-bottom-right',
              progressBar: true,
              closeButton: true
            });
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error: any) {
          this.toastr.error(this.fetchResource.error()?.message || 'Failed to add employee', 'Error', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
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
          this.toastr.success('Financial details saved successfully', 'Success', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
          this.employeeChanged.emit();
          this.close.emit();
        } else {
          this.toastr.error(this.fetchResource.error()?.message, 'Error', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch(error => {
        this.toastr.error(this.fetchResource.error()?.message || 'Failed to save financial details', 'Error', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          progressBar: true,
          closeButton: true
        });
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else if (this.mode === 'edit' && this.step === 2) {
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
      if (this.employeeData.data === null || this.employeeData.data === undefined) {
        this.fetchResource.fetch<any>(
          this.employeeService.addFinancials(dataToSend)
        ).then(result => {
          if (result) {
            this.toastr.success('Financial details saved successfully', 'Success', {
              timeOut: 3000,
              positionClass: 'toast-bottom-right',
              progressBar: true,
              closeButton: true
            });
            this.employeeChanged.emit();
            this.close.emit();
          } else {
            this.toastr.error(this.fetchResource.error()?.message, 'Error', {
              timeOut: 3000,
              positionClass: 'toast-bottom-right',
              progressBar: true,
              closeButton: true
            });
          }
          this.loading = false;
          this.cdr.detectChanges();
        }).catch(error => {
          this.toastr.error(this.fetchResource.error()?.message || 'Failed to save financial details', 'Error', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
      else {
        this.fetchResource.fetch<any>(
          this.employeeService.updateFinancials(dataToSend)
        ).then(result => {
          if (result) {
            this.toastr.success('Financial details updated successfully', 'Success', {
              timeOut: 3000,
              positionClass: 'toast-bottom-right',
              progressBar: true,
              closeButton: true
            });
            this.employeeChanged.emit();
            this.close.emit();
          } else {
            this.toastr.error(this.fetchResource.error()?.message, 'Error', {
              timeOut: 3000,
              positionClass: 'toast-bottom-right',
              progressBar: true,
              closeButton: true
            });
          }
          this.loading = false;
          this.cdr.detectChanges();
        }).catch(error => {
          this.toastr.error(this.fetchResource.error()?.message || 'Failed to update financial details', 'Error', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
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

  allowPanInput(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    const position = input.selectionStart || 0;
    const charCode = event.charCode;

    // Allow backspace, delete, arrow keys, etc.
    if (event.keyCode === 8 || event.keyCode === 46 || event.keyCode === 37 || event.keyCode === 39) {
      return;
    }

    // Position 1-5: Only alphabets (A-Z or a-z)
    if (position >= 0 && position <= 4) {
      if ((charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) { // Not A-Z and not a-z
        event.preventDefault();
      }
    }
    // Position 6-9: Only digits (0-9)
    else if (position >= 5 && position <= 8) {
      if (charCode < 48 || charCode > 57) { // 0-9 ASCII codes
        event.preventDefault();
      }
    }
    // Position 10: Only alphabet (A-Z or a-z)
    else if (position === 9) {
      if ((charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) { // Not A-Z and not a-z
        event.preventDefault();
      }
    }
    // Beyond position 10: Prevent input
    else if (position >= 10) {
      event.preventDefault();
    }
  }

  allowAccountNumberInput(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const charCode = event.charCode;

    // Allow backspace, delete, arrow keys, etc.
    if (event.keyCode === 8 || event.keyCode === 46 || event.keyCode === 37 || event.keyCode === 39) {
      return;
    }

    // Only allow digits (0-9)
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }

    // Check if adding this character would exceed 18 digits
    if (value.length >= 18) {
      event.preventDefault();
    }
  }

  allowIfscInput(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    const position = input.selectionStart || 0;
    const charCode = event.charCode;

    // Allow backspace, delete, arrow keys, etc.
    if (event.keyCode === 8 || event.keyCode === 46 || event.keyCode === 37 || event.keyCode === 39) {
      return;
    }

    // Position 1-4: Only alphabets (A-Z or a-z)
    if (position >= 0 && position <= 3) {
      if ((charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) { // Not A-Z and not a-z
        event.preventDefault();
      }
    }
    // Position 5: Only digit 0
    else if (position === 4) {
      if (charCode !== 48) { // 0 ASCII code
        event.preventDefault();
      }
    }
    // Position 6-11: Alphanumeric (A-Z, a-z, 0-9)
    else if (position >= 5 && position <= 10) {
      if ((charCode < 48 || charCode > 57) && (charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)) { // Not 0-9, not A-Z, and not a-z
        event.preventDefault();
      }
    }
    // Beyond position 11: Prevent input
    else if (position >= 11) {
      event.preventDefault();
    }
  }

  onPanInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const panControl = this.employeeForm.get('pan');
    if (panControl) {
      const upperValue = input.value.toUpperCase();
      panControl.setValue(upperValue);
      panControl.markAsTouched();
      panControl.updateValueAndValidity();

      // Force change detection
      setTimeout(() => {
        panControl.updateValueAndValidity();
        this.cdr.detectChanges();
      }, 0);
    }
  }

  onIfscInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const ifscControl = this.employeeForm.get('ifsc');
    if (ifscControl) {
      const upperValue = input.value.toUpperCase();
      ifscControl.setValue(upperValue);
      ifscControl.markAsTouched();
      ifscControl.updateValueAndValidity();

      // Force change detection
      setTimeout(() => {
        ifscControl.updateValueAndValidity();
        this.cdr.detectChanges();
      }, 0);
    }
  }
}
