import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { EmployeeManagement } from '../../../shared/services/core-services/employee-management';
import { ToastrService } from 'ngx-toastr';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';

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
  @Output() close = new EventEmitter<void>();
  @Output() editEmployee = new EventEmitter<any>();
  @Output() deleteEmployee = new EventEmitter<void>();
  showDeleteConfirm = false;
  user: any = null;
  profileForm: FormGroup;

  constructor(private fb: FormBuilder, private employeeService: EmployeeManagement, private toastr: ToastrService, private fetchResource: FetchResource) {
    this.profileForm = this.fb.group({
      id: [''],
      name: [''],
      email: [''],
      google_id: [''],
      email_verified_at: [''],
      employee_id: [''],
      status: ['Inactive'],
      designation: [''],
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
    if (changes['employeeData'] && changes['employeeData'].currentValue) {
      const data = { ...changes['employeeData'].currentValue };
      ['email_verified_at', 'joining_date', 'dob', 'created_at', 'updated_at'].forEach(field => {
        if (data[field]) {
          data[field] = data[field].slice(0, 10);
        }
      });
      this.profileForm.patchValue(data);
    }
  }

  onClose() {
    this.close.emit();
  }

  toggleStatus() {
    const current = this.profileForm.value.status;
    this.profileForm.patchValue({ status: current === 'Active' ? 'Inactive' : 'Active' });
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
}
