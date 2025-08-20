import { Component, OnInit, AfterViewInit, ViewChild, effect, signal, computed } from '@angular/core';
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

@Component({
  selector: 'app-employee-management',
  imports: [CommonModule, FormsModule, MatTableModule, AddEmployee, Profile, CustomEmailTemplate, BulkUpload],
  templateUrl: './employee-management.html',
  styleUrl: './employee-management.css',
  standalone: true
})
export class EmployeeManagement implements OnInit, AfterViewInit {
  searchTerm: string = '';
  employees = signal<Employee[]>([]);
  filteredEmployees = signal<Employee[]>([]);
  showAddEmployeeModal: boolean = false;
  showProfileModal: boolean = false;
  showEmailTemplateModal: boolean = false;
  showBulkUploadModal: boolean = false;
  selectedEmployeeForEdit: any = null;
  addEmployeeMode: 'add' | 'edit' = 'add';
  @ViewChild(Profile) profileComponent?: Profile;
  selectedEmployee = signal<Employee | null>(null);

  displayedColumns: string[] = ['employee', 'employeeId', 'status', 'role', 'joiningDate', 'action'];

  constructor(
    private toastr: ToastrService,
    private fetchResource: FetchResource, 
    private employeeService: EmployeeService,
  ) {}

  async ngOnInit(): Promise<void> {
    await this.loadEmployees();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.filteredEmployees.set([...this.employees()]);
    });
  }

  async loadEmployees(): Promise<void> {
    try {
      const result = await this.fetchResource.fetch<{ employees: Employee[] }>(
        this.employeeService.getAllEmployees()
      );
      if (result !== null && result !== undefined) {
        this.filteredEmployees.set(result.employees);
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
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredEmployees.set([...this.employees()]);
      return;
    }
    const searchLower = this.searchTerm.toLowerCase();
    this.filteredEmployees.set(
      this.employees().filter(employee =>
        employee.name.toLowerCase().includes(searchLower) ||
        employee.email.toLowerCase().includes(searchLower) ||
        employee.employee_id.toLowerCase().includes(searchLower) ||
        employee.designation.toLowerCase().includes(searchLower)
      )
    );
  }

  async viewEmployee(employee_id: string | number): Promise<void> {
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
  }

  openEditEmployeeFromProfile(employeeData: any): void {
    this.closeProfileModal();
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
}
