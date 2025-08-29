import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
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
import { LeaveType } from '../../../shared/models/responseModels/leaveTypeResponse';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { ToastrService } from 'ngx-toastr';
import { Loader } from "../../loader/loader";


@Component({
  selector: 'app-leave-types',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, MatMenuModule,
    MatButtonModule, MatIconModule, MatExpansionModule, MatInputModule, MatSelectModule, MatFormFieldModule, Loader],
  templateUrl: './leave-types.html',
  styleUrl: './leave-types.css'
})
export class LeaveTypes {

  // Define signals and form group
  leaveTypeForm!: FormGroup;
  loading = signal(true);
  applicable_to: string[] = [];
  @Input() leaveTypes: LeaveType[] = [];
  @Output() refreshRequested = new EventEmitter<void>();
  isEditMode: boolean = false;
  LeaveTypeId: number = 0;
  isConfirmModalOpened: boolean = false;
  LeaveTypeName: string = '';
  isLoading : boolean = false;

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
  // Method to save leave type
  saveLeaveType(): void {
    this.isLoading = true;
    const formValue = this.leaveTypeForm.value;
    if (this.isEditMode) {
      this.EditLeave(formValue);
      return;
    }
    if (this.leaveTypeForm.invalid) {
      this.leaveTypeForm.markAllAsTouched();
      return;
    }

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
          this.toastr.success(response.message, 'Success', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
          this.refreshRequested.emit(); // Refresh the list after saving
          this.applicable_to = [];
          this.leaveTypeForm.get('applicable_to')?.setValue([]);
        },
        error: (error) => {
          this.toastr.error(error.message || 'Failed to save leave type', 'Error', {
            timeOut: 3000,
            positionClass: 'toast-bottom-right',
            progressBar: true,
            closeButton: true
          });
        }
      });
    } catch (error) {
      this.toastr.error('Failed to load leave types', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
        progressBar: true,
        closeButton: true
      });
    }
    this.clearForm();
    this.isLoading = false;
  }
  
  openAddModal() {
    this.isEditMode = false;
    this.clearForm();
  }

  openEditModal(leaveType: LeaveType) {
    this.isEditMode = true;
    this.LeaveTypeId = leaveType.id;
    this.leaveTypeForm.patchValue({
      name: leaveType.name,
      is_paid: leaveType.is_paid,
      description: leaveType.description,
      entitlement_amount: leaveType.entitlement_amount,
      entitlement_unit: leaveType.entitlement_unit,
      entitlement_frequency: leaveType.entitlement_frequency,
      accrual_amount: leaveType.accrual_amount,
      accrual_period: leaveType.accrual_period,
      min_service_months: leaveType.min_service_months,
      gender_eligibility: leaveType.gender_eligibility,
      carry_forward: leaveType.carry_forward,
      carry_forward_limit: leaveType.carry_forward_limit,
      encashment_allowed: leaveType.encashment_allowed,
      applicable_to: leaveType.applicable_to || [],
      encashment_leave_days: leaveType.encashment_leave_days,
      notice_period_days: leaveType.notice_period_days,
      is_active: leaveType.is_active,
    });
  }


  // Method to clear the form
  clearForm() {
    this.applicable_to = [];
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

  async EditLeave(leaveType: LeaveType) {
    leaveType.code = this.generateCodeFromName(leaveType.name);
    await this.updateLeaveTypeApiHandler(this.LeaveTypeId, leaveType);
  }

  async toggleActivation(leaveType: LeaveType) {
    leaveType.is_active = !leaveType.is_active;
    leaveType.code = this.generateCodeFromName(leaveType.name);
    await this.updateLeaveTypeApiHandler(leaveType.id, leaveType);
  }

  async updateLeaveTypeApiHandler(id: number, leaveType: LeaveType) {
    this.isLoading = true;
    try {
      const result = await this.leaveManagementService.UpdateLeaveType(id, leaveType).toPromise();
      if (result !== null && result !== undefined) {
        this.toastr.success(result.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this, this.LeaveTypeId = 0;
        this.refreshRequested.emit();
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error', {
            timeOut: 3000,
            positionClass: 'toast-top-right',
            progressBar: true,
            closeButton: true
          });
        }
      }
    } catch (error) {
      this.toastr.error('Failed to load leave types', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
    }
    this.isLoading = false;
  }

  async DeleteLeaveType() {
    this.isLoading = true;
    try {
      const result = await this.leaveManagementService.DeleteLeaveType(this.LeaveTypeId).toPromise();
      if (result !== null && result !== undefined) {
        this.toastr.success(result.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.refreshRequested.emit();
        this.LeaveTypeId = 0;
        this.isConfirmModalOpened = false;
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error', {
            timeOut: 3000,
            positionClass: 'toast-top-right',
            progressBar: true,
            closeButton: true
          });
        }
      }
    } catch (error) {
      this.toastr.error('Failed to load leave types', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
    }
    this.isLoading = false;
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

  openConfirmModal(LeaveTypeId: number , LeaveTypeName: string) {
    this.LeaveTypeName = LeaveTypeName;
    this.LeaveTypeId = LeaveTypeId;
    this.isConfirmModalOpened = true;
  }

  closeConfirmModal() {
    this.isConfirmModalOpened = false;
  }

}


