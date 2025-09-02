import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { EmployeeManagement } from '../../../shared/services/core-services/employee-management';
import { ToastrService } from 'ngx-toastr';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { Designation } from '../../../shared/models/responseModels/designationResponse';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit, OnChanges {
  @Input() open: boolean = false;
  @Input() employeeData: any = null;
  @Input() assigningmanagers: any[] = [];
  @Input() designationData: Designation [] = [];
  @Output() close = new EventEmitter<void>();
  @Output() editEmployee = new EventEmitter<any>();
  @Output() deleteEmployee = new EventEmitter<void>();
  @Output() employeeChanged = new EventEmitter<void>();
  showDeleteConfirm = false;
  user: any = null;
  profileForm: FormGroup;
  financials: any = null;
  IsPersonalInfoCompleted: boolean = false;
  IsFinancialsCompleted: boolean = false;
  selectedManager?: { id: any; name: any; };

  constructor(private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private employeeService: EmployeeManagement,
    private toastr: ToastrService,
    private fetchResource: FetchResource) {
    this.profileForm = this.fb.group({
      id: [''],
      name: [''],
      email: [''],
      google_id: [''],
      email_verified_at: [''],
      employee_id: [''],
      status: ['Inactive'],
      designation_id: [''],
      department: [''],
      type: [''],
      joining_date: [''],
      phone_number: [''],
      dob: [''],
      gender: [''],
      bloodgroup: [''],
      address: [''],
      work_location: [''],
      assigning_manager: [''],
      created_at: [''],
      updated_at: ['']
    });
  }

  ngOnInit() {
    if (this.employeeData) {
      this.profileForm.patchValue(this.employeeData);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['employeeData']?.currentValue) {
      this.handleEmployeeData();
    }
  }

  private async handleEmployeeData() {
    const data = { ...this.employeeData };

    ['email_verified_at', 'joining_date', 'dob', 'created_at', 'updated_at'].forEach(field => {
      if (data[field]) {
        data[field] = data[field].slice(0, 10);
      }
    });
    const selectedManager = this.assigningmanagers.find(
  manager => manager.employee_id === this.employeeData.assigning_manager
);

this.selectedManager = {
  id: this.employeeData.assigning_manager,
  name: selectedManager?.name || ''
};

// Assign the full object to data.assigning_manager
data.assigning_manager = {
  id: this.selectedManager.id,
  name: this.selectedManager.name
};

    this.profileForm.patchValue(data);

    if (
      data.phone_number &&
      data.dob &&
      data.bloodgroup &&
      data.address &&
      data.work_location &&
      data.gender
    ) {
      this.IsPersonalInfoCompleted = true;
    }

    this.cdr.detectChanges();
    try {
      const financialsResponse = await this.fetchResource.fetch<any>(
        this.employeeService.getFinancials(this.employeeData?.id || '')
      );

      if (financialsResponse && financialsResponse.data) {
        this.financials = financialsResponse.data;

        if (
          this.financials.aadhaar_number !== null &&
          this.financials.pan_number !== null &&
          this.financials.account_holder_name !== null &&
          this.financials.bank_name !== null &&
          this.financials.account_number !== null &&
          this.financials.ifsc_code !== null
        ) {
          this.IsFinancialsCompleted = true;
        } else {
          this.IsFinancialsCompleted = false;
        }

        this.cdr.detectChanges();
      }
    } catch (err) {
      console.error('Failed to fetch financials', err);
    }
  }

  onClose() {
    this.close.emit();
  }

  async toggleStatus() {
    const current = this.profileForm.value.status;
    try {
      let status: number;
      if (this.profileForm.value.status === 'active') {
        status = 0;
      }
      else if (this.profileForm.value.status === 'inactive') {
        status = 1;
      } else {
        throw new Error('Invalid employee status value');
      }

      const result = await this.fetchResource.fetch<any>(
        this.employeeService.updateEmployeeStatus(this.profileForm.value.id, status)
      );
      if (result && result.data) {
        this.toastr.success(`Employee status updated to ${result.data.status}`, 'Success');
        this.cdr.detectChanges();
        this.employeeChanged.emit();
        setTimeout(() => this.close.emit(), 10);
      }
      else {
        this.toastr.error('Failed to update employee status', 'Error');
      }
    }
    catch (error: any) {
      this.toastr.error(this.fetchResource.error()?.message || 'Failed to update employee status', 'Error');
      this.profileForm.patchValue({ status: current });
    }
  }

  async openEditEmployee() {
    const value = this.profileForm.value;
    try {
      const financials = await this.fetchResource.fetch<any>(
        this.employeeService.getFinancials(value.id)
      );
      const data = financials.data;
      this.editEmployee.emit({ ...value, data });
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
      this.toastr.success('Employee deleted successfully', 'Success');
      this.deleteEmployee.emit();
      this.close.emit();
    } catch (error: any) {
      this.toastr.error(error?.message || 'Failed to delete employee', 'Error');
    }
  }
  
  // Helper method to get designation name by ID
  getDesignationNameById(id: number): string {
  const designation = this.designationData.find(des => des.designation_id === id);
  return designation ? designation.designation_name : 'Unknown';
}

}
