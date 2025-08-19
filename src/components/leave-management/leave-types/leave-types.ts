import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from '@angular/material/form-field';
import { leaveManagement } from '../../../shared/services/core-services/leave-management-service';
import { LeaveType, LeaveTypeResponse } from '../../../shared/models/responseModels/leaveTypeResponse';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-leave-types',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, MatMenuModule,
    MatButtonModule, MatIconModule, MatExpansionModule, MatInputModule, MatSelectModule, MatFormFieldModule],
  templateUrl: './leave-types.html',
  styleUrl: './leave-types.css'
})
export class LeaveTypes implements OnInit {

  // Define signals and form group
  leaveTypes = signal<LeaveType[]>([]);
  leaveTypeForm!: FormGroup;
  loading = signal(true);
  applicable_to: string[] = [];

  constructor(
    private leaveManagementService: leaveManagement,
    private fetchResource: FetchResource,
    private toastr: ToastrService,
    private fb: FormBuilder
  ) {
    this.leaveTypeForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      is_paid: [true, Validators.required],
      description: ['', Validators.maxLength(250)],
      entitlement_amount: [1, [Validators.required, Validators.min(1), Validators.max(365)]],
      entitlement_unit: ['days', Validators.required],
      entitlement_frequency: ['annual', Validators.required],
      accrual_amount: [0, [Validators.min(0), Validators.max(365)]],
      accrual_period: [{ value: 0, disabled: true }],
      min_service_months: [0, [Validators.min(0), Validators.max(12)]],
      gender_eligibility: ['all'],
      carry_forward: [false],
      carry_forward_limit: [null, Validators.min(0)],
      encashment_allowed: [false],
      applicable_to: [[], Validators.required],
      encashment_leave_days: [null, Validators.min(0)],
      notice_period_days: [3, [Validators.min(0)]],
      is_active: [true]
    });
  }

  // Method to initialize the form and load leave types
  ngOnInit(): void {
    this.getAllLeaveTypes();
  }

  // Method to fetch all leave types
  async getAllLeaveTypes() {
    try {
      const result = await this.leaveManagementService.getLeaveTypes().toPromise();
      if (result !== null && result !== undefined) {
        this.leaveTypes.set(Array.isArray(result.data) ? result.data : []);
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed to load leave types', 'Error');
    }
  }

  // Method to save leave type
  saveLeaveType(): void {
    if (this.leaveTypeForm.invalid) {
      this.leaveTypeForm.markAllAsTouched();
      return;
    }
    const formValue = this.leaveTypeForm.value;
    formValue.code = this.generateCodeFromName(formValue.name);
    if (
      !this.leaveTypeForm.get('accrual_period')?.enabled ||
      formValue.accrual_period == null
    ) {
      formValue.accrual_period = 0;
    }

    try {
      this.leaveManagementService.saveLeaveType(formValue).subscribe({
        next: (response) => {
          this.toastr.success(response.message, 'Success');
          this.getAllLeaveTypes(); // Refresh the list after saving
        },
        error: (error) => {
          this.toastr.error(error.message || 'Failed to save leave type', 'Error');
        }
      });
    } catch (error) {
      this.toastr.error('Failed to load leave types', 'Error');
    }
    this.clearForm();
  }

  // Method to clear the form
  clearForm() {
    this.leaveTypeForm.reset({
      name: '',
      is_paid: true,
      description: '',
      entitlement_amount: 1,
      entitlement_unit: 'days',
      entitlement_frequency: 'annual',
      accrual_amount: 0,
      accrual_period: 0,
      min_service_months: 0,
      gender_eligibility: 'all',
      carry_forward: false,
      carry_forward_limit: null,
      encashment_allowed: false,
      applicable_to: [],
      encashment_leave_days: null,
      notice_period_days: 3,
      is_active: true
    });
    const checkboxes = document.querySelectorAll('.custom-checkbox') as NodeListOf<HTMLInputElement>;
    checkboxes.forEach(cb => cb.checked = false);
    this.leaveTypeForm.get('accrual_period')?.disable();
  }

  // Method to handle accrual days change
  onAccrualDaysChange($event: Event) {
    const input = $event.target as HTMLInputElement;
    const accrualPeriod = this.leaveTypeForm.get('accrual_period');

    if (+input.value > 0) {
      accrualPeriod?.enable();
    } else {
      accrualPeriod?.setValue('');
      accrualPeriod?.disable();
    }
  }

  // Method to handle leave type checkbox change
  onLeaveTypeChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const value = checkbox.value;

    if (checkbox.checked) {
      if (!this.applicable_to.includes(value)) {
        this.applicable_to.push(value);
      }
    } else {
      this.applicable_to = this.applicable_to.filter(item => item !== value);
    }
    this.leaveTypeForm.get('applicable_to')?.setValue(this.applicable_to);
  }

  // Method to handle carry forward checkbox change
  onCarryForwardChange($event: Event) {
    const checkbox = $event.target as HTMLInputElement;
    this.leaveTypeForm.get('carry_forward')?.setValue(checkbox.checked);
    if (!checkbox.checked) {
      this.leaveTypeForm.get('carry_forward')?.setValue(null);
      this.leaveTypeForm.get('carry_forward')?.disable();
    } else {
      this.leaveTypeForm.get('carry_forward')?.enable();
    }
  }

  // Method to handle encashment checkbox change
  onEncashmentChange($event: Event) {
    const checkbox = $event.target as HTMLInputElement;
    this.leaveTypeForm.get('encashment_allowed')?.setValue(checkbox.checked);
    if (!checkbox.checked) {
      this.leaveTypeForm.get('encashment_leave_days')?.setValue(null);
      this.leaveTypeForm.get('encashment_leave_days')?.disable();
    } else {
      this.leaveTypeForm.get('encashment_leave_days')?.enable();
    }
  }

  generateCodeFromName(name: string, maxLength = 5): string {
    if (!name) return '';
    const words = name.match(/\b\w/g) || []; // first letters of words
    // Join initials and uppercase
    let code = words.join('').toUpperCase();
    // Remove any non-alphanumeric (should be none here) and limit length
    code = code.replace(/[^A-Z0-9]/g, '').slice(0, maxLength);

    return code;
  }
}


