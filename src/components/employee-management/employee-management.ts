import { Component, OnInit, AfterViewInit, ViewChild, effect, signal, computed, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { ToastrService } from 'ngx-toastr';
import { FetchResource } from '../../shared/services/generic/fetch-resource';
import { EmployeeManagement as EmployeeService } from '../../shared/services/core-services/employee-management';
import { Employee } from '../../shared/models/responseModels/Employee';
import { AddEmployee } from './add-employee/add-employee';
import { Profile } from './profile/profile';
import { CustomEmailTemplate } from './custom-email-template/custome-email-template';
import { BulkUpload } from './bulk-upload/bulk-upload';
import { Loader } from "../loader/loader";
import { Designation } from '../../shared/models/responseModels/designationResponse';

@Component({
  selector: 'app-employee-management',
  imports: [CommonModule, FormsModule, MatTableModule, AddEmployee, Profile, CustomEmailTemplate, BulkUpload, Loader],
  templateUrl: './employee-management.html',
  styleUrl: './employee-management.css',
  standalone: true
})
export class EmployeeManagement implements OnInit, AfterViewInit {
  employeeSearchTerm = signal('');
  employees = signal<Employee[]>([]);
  showAddEmployeeModal: boolean = false;
  showProfileModal: boolean = false;
  showEmailTemplateModal: boolean = false;
  showBulkUploadModal: boolean = false;
  selectedEmployeeForEdit: any = null;
  addEmployeeMode: 'add' | 'edit' = 'add';
  @ViewChild(Profile) profileComponent?: Profile;
  selectedEmployee = signal<Employee | null>(null);
  assigningmanagers: any;
  isLoading: boolean = false;
  designationData: Designation[] = [];

  displayedColumns: string[] = ['employee', 'employeeId', 'status', 'role', 'joiningDate', 'action'];

  constructor(
    private toastr: ToastrService,
    private fetchResource: FetchResource,
    private employeeService: EmployeeService,
  ) { }

  async ngOnInit(): Promise<void> {
    await this.getDesignation();
    await this.loadEmployees();
    await this.getassigningmanagers();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.employees.set([...this.employees()]);
    });
  }

  async loadEmployees(): Promise<void> {
    this.isLoading = true;
    try {
      const result = await this.fetchResource.fetch<{ employees: Employee[] }>(
        this.employeeService.getAllEmployees()
      );
      if (result !== null && result !== undefined) {
        this.employees.set(result.employees);
        return;
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
        return;
      }
    } catch (error) {
      this.toastr.error('Failed to load employees', 'Error');
      return;
    }
    finally {
      this.isLoading = false;
    }
  }

  async getDesignation() {
    try {
      const result = await this.employeeService.getdesignations().toPromise();
      if (result !== null && result !== undefined) {
        this.designationData = result;
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed', 'Error');
    }
  }

  async getassigningmanagers() {
    try {
      const result = await this.employeeService.getAssigningManagers().toPromise();
      if (result !== null && result !== undefined) {
        this.assigningmanagers = result.data;
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed', 'Error');
    }
  }

  filteredEmployees = computed(() => {
    const term = this.employeeSearchTerm().toLowerCase().trim();

    if (!term) return this.employees();

    return this.employees().filter(employee =>
      employee.name?.toLowerCase().includes(term) ||
      employee.email?.toLowerCase().includes(term) ||
      employee.employee_id?.toLowerCase().includes(term) 
    );
  });

  async viewEmployee(employee_id: string | number): Promise<void> {
    this.isLoading = true;
    this.selectedEmployee.set(null);
    this.showProfileModal = true;
    try {
      const result = await this.fetchResource.fetch<any>(
        this.employeeService.getEmployeeById(employee_id)
      );
      if (result && result.employee) {
        this.selectedEmployee.set(result.employee);
      } else {
        this.toastr.error('Employee not found', 'Error');
        this.showProfileModal = false;
      }
    } catch (error) {
      this.toastr.error('Employee not found', 'Error');
      this.showProfileModal = false;
    }
    finally {
      this.isLoading = false;
    }
  }

  openEditEmployeeFromProfile(employeeData: any): void {
    this.closeProfileModal();
    employeeData.assigning_manager = employeeData.assigning_manager.id;
    this.selectedEmployeeForEdit = employeeData;
    this.addEmployeeMode = 'edit';
    this.showAddEmployeeModal = true;
  }

  addNewEmployee(): void {
    this.selectedEmployeeForEdit = null;
    this.addEmployeeMode = 'add';
    this.showAddEmployeeModal = true;
  }

  closeAddEmployeeModal(): void {
    this.showAddEmployeeModal = false;
    this.selectedEmployeeForEdit = null;
    this.addEmployeeMode = 'add';
  }

  onEmailSettings(): void {
    this.showEmailTemplateModal = true;
  }

  onBulkUpload(): void {
    this.showBulkUploadModal = true;
  }

  closeBulkUploadModal(): void {
    this.showBulkUploadModal = false;
  }

  async handleBulkUpload(file: File): Promise<void> {
    try {
      this.toastr.success(`File "${file.name}" uploaded successfully!`, 'Success');

      await this.loadEmployees();
    } catch (error) {
      this.toastr.error('Failed to upload file. Please try again.', 'Error');
    }
  }

  closeProfileModal(): void {
    this.showProfileModal = false;
  }

  closeEmailTemplateModal(): void {
    this.showEmailTemplateModal = false;
  }

  onEmailTemplateSaved(templateData: any): void {
    this.toastr.success('Email template saved successfully!', 'Success');
    console.log('Email template saved:', templateData);
  }

  async handleEmployeeDeleted(): Promise<void> {
    this.closeProfileModal();
    await this.loadEmployees();
  }

  async handleEmployeeChanged(): Promise<void> {
    await this.loadEmployees();
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  formatDate(dateString: string | null): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric'
    });
  }
  // Helper method to get designation name by ID
  getDesignationNameById(id: number): string {
    console.log(id);
    const designation = this.designationData.find(des => des.designation_id === id);
    return designation ? designation.designation_name : 'Unknown';
  }
}
