import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { FetchResource } from '../../shared/services/generic/fetch-resource';
import { EmployeeManagement as EmployeeService } from '../../shared/services/core-services/employee-management';
import { Employee } from '../../shared/models/responseModels/Employee';
import { Router } from '@angular/router';
import { AddEmployee } from './add-employee/add-employee';
import { Profile } from './profile/profile';

@Component({
  selector: 'app-employee-management',
  imports: [CommonModule, FormsModule, AddEmployee, Profile],
  templateUrl: './employee-management.html',
  styleUrl: './employee-management.css',
  standalone: true
})
export class EmployeeManagement implements OnInit, AfterViewInit {
  searchTerm: string = '';
  filteredEmployees: Employee[] = [];
  employees?: Employee[];
  showAddEmployeeModal: boolean = false;
  showProfileModal: boolean = false;

  constructor(
    private toastr: ToastrService,
    private fetchResource: FetchResource, 
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    this.employees = await this.loadEmployees();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.filteredEmployees = [...(this.employees ?? [])];
    });
  }

  async loadEmployees(): Promise<Employee[] | undefined> {
    try {
      const result = await this.fetchResource.fetch<Employee[]>(
        this.employeeService.getAllEmployees()
      );
      if (result !== null && result !== undefined) {
        this.employees = result;
        return result;
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        } else {
          this.toastr.error('Failed to load employees', 'Error');
        }
        return undefined;
      }
    } catch (error) {
      this.toastr.error('Failed to load employees', 'Error');
      return undefined;
    }
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredEmployees = [...(this.employees ?? [])];
      return;
    }
    const searchLower = this.searchTerm.toLowerCase();
    this.filteredEmployees = (this.employees ?? []).filter(employee =>
      employee.name.toLowerCase().includes(searchLower) ||
      employee.email.toLowerCase().includes(searchLower) ||
      employee.employee_id.toLowerCase().includes(searchLower) ||
      employee.designation.toLowerCase().includes(searchLower)
    );
  }

  viewEmployee(employee: Employee): void {
    this.toastr.info(`Viewing details for ${employee.name}`, 'Employee Details');
    console.log('View employee:', employee);
  }

  addNewEmployee(): void {
    this.showAddEmployeeModal = true;
  }

  closeAddEmployeeModal(): void {
    this.showAddEmployeeModal = false;
  }

  onEmailSettings(): void {
    this.toastr.info('Email Settings feature clicked', 'Info');
  }

  onBulkUpload(): void {
    this.showProfileModal = true;
  }

  closeProfileModal(): void {
    this.showProfileModal = false;
  }

  editEmployee(employee: Employee): void {
    console.log('Edit employee:', employee);
  }

  deleteEmployee(employeeId: number): void {
    console.log('Delete employee:', employeeId);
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
