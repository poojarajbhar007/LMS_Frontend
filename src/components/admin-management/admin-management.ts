import { Component, OnInit, signal, computed } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FetchResource } from '../../shared/services/generic/fetch-resource';
import { AdminManagement as AdminService } from '../../shared/services/core-services/admin-management-service';
import { UserResponse } from '../../shared/models/responseModels/UserResponse';
import { Role } from '../../shared/constants/role';
import { Loader } from "../loader/loader";

@Component({
  selector: 'app-admin-management',
  imports: [
    FormsModule, CommonModule,
    Loader
],
  templateUrl: './admin-management.html',
  styleUrl: './admin-management.css'
})
export class AdminManagement implements OnInit {

  // define variables
  selectedUserIds: number[] = [];
  selectedUserId!: number;
  selectedUserName!: string;
  isConfirmModalOpened: boolean = false;
  checked: boolean = false;
  adminSearchTerm = signal('');
  empolyeeSearchTerm = signal('');
  adminUsers = signal<UserResponse[]>([]);
  Employees = signal<UserResponse[]>([]);
  selectedCount: number = 0;
  isLoading : boolean = false;

  constructor(
    private toastr: ToastrService,
    private AdminService: AdminService,
    private fetchResource: FetchResource
  ) { }

  // Methods 
  ngOnInit(): void {
    this.isLoading = true;
    this.displayAdminUsers();
    this.isLoading = false;
  }
  // Method to load users based on role
  async loadUsers(role: string): Promise<UserResponse[]> { 
    this.isLoading = true;
    try {
      const result = await this.fetchResource.fetch<{ users: UserResponse[] }>(
        this.AdminService.getUserByRole(role)
      );

      if (result !== null && result !== undefined) {
        const users = (result.users || []).map(user => ({
          ...user,
          isAdmin: user.role.toLowerCase() === Role.Admin.toLowerCase()
        }));

        return users; // return the list
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error', {
            timeOut: 3000,
            positionClass: 'toast-top-right',
            progressBar: true,
            closeButton: true
          });
        }
        return []; // return empty list on failure
      }
    } catch (error) {
      this.toastr.error('Failed to load employees', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
      return []; // return empty list on error
    }
    finally {
      this.isLoading = false;
    }
  }

  // Computed property to filter admin users based on search term
  filteredAdminUsers = computed(() => {
    const query = this.adminSearchTerm().trim().toLowerCase();
    if (!query) return this.adminUsers();

    return this.adminUsers().filter(user =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
    );
  });

  // Computed property to filter employees based on search term
  filteredEmployees = computed(() => {
    const query = this.empolyeeSearchTerm().trim().toLowerCase();
    if (!query) return this.Employees();
    return this.Employees().filter(employee =>
      employee.name.toLowerCase().includes(query) ||
      employee.email.toLowerCase().includes(query) ||
      employee.department.toLowerCase().includes(query)
    );
  });

  // Method to display admin users
  async displayAdminUsers() {
    const users = await this.loadUsers(Role.Admin);
    this.adminUsers.set(users);
  }

  // Method to display non-admin users
  async displayNonAdminUsers() {
    const users = await this.loadUsers(Role.Employee);
    this.Employees.set(users);
  }

  // Method to get initials from the user's name
  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  // Method to toggle admin status of a user
  onToggle(user: any) {
    if (user.isAdmin) {
      this.selectedCount++;
      if (!this.selectedUserIds.includes(user.id)) {
        this.selectedUserIds.push(user.id);
      }
    } else {
      this.selectedCount--;
      this.selectedUserIds = this.selectedUserIds.filter(id => id !== user.id);
    }
  }

  // Method to assign admin roles to selected users
  assignAdmin() {
    this.isLoading = true;
    this.AdminService.assignAdminRoles(this.selectedUserIds).subscribe({
      next: (response) => {
        this.toastr.success(response.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        // Optionally, you can refresh the list of users or perform other actions
        this.selectedUserIds = []; // Clear selected user IDs after assignment
        this.selectedCount = 0; // Reset selected count
        this.displayNonAdminUsers(); // Refresh non-admin users list
        this.displayAdminUsers(); // Refresh admin users list
      },
      error: (err) => {
        this.toastr.error(err.error.message || 'Failed to assign admin roles', 'Error', {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
      },
      complete: () => { this.isLoading = false; }
    });
  }

  // Method to revoke admin role from a user
  revokeAdmin(userId: number) {
    this.isLoading = true;
    this.AdminService.removeAdminRole(userId).subscribe({
      next: (response) => {
        this.toastr.success(response.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.displayAdminUsers(); // Refresh admin users list
      }
      ,complete: () => { this.isLoading = false; },
    });

  }

  openConfirmModal(userId: number, username: string) {
    this.selectedUserId = userId;
    this.selectedUserName = username;
    this.isConfirmModalOpened = true;
  }

  closeConfirmModal() {
    this.isConfirmModalOpened = false;
  }

  confirmRevoke() {
    this.revokeAdmin(this.selectedUserId);
    this.closeConfirmModal();
  }
}
