import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-management',
  imports: [CommonModule],
  templateUrl: './employee-management.html',
  styleUrl: './employee-management.css',
  standalone: true
})
export class EmployeeManagement {
  employees = [
    { id: 1, name: 'John Doe', email: 'john@company.com', department: 'Engineering', position: 'Senior Developer' },
    { id: 2, name: 'Jane Smith', email: 'jane@company.com', department: 'Marketing', position: 'Marketing Manager' },
    { id: 3, name: 'Mike Johnson', email: 'mike@company.com', department: 'HR', position: 'HR Specialist' }
  ];

  addEmployee(): void {
    console.log('Add employee functionality');
  }

  editEmployee(employee: any): void {
    console.log('Edit employee:', employee);
  }

  deleteEmployee(employeeId: number): void {
    console.log('Delete employee:', employeeId);
  }
}
