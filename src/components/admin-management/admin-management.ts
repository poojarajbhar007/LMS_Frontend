import { Component, OnInit,signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FetchResource } from '../../shared/services/generic/fetch-resource';
import { AdminManagement as AdminService } from '../../shared/services/core-services/admin-management';
import { UserResponse } from '../../shared/models/responseModels/UserResponse';
import { Role } from '../../shared/constants/role';


@Component({
  selector: 'app-admin-management',
  imports: [ 
    FormsModule ,CommonModule  ],
  templateUrl: './admin-management.html',
  styleUrl: './admin-management.css'
})
export class AdminManagement implements OnInit {
  // define variables
selectedUserIds: number[] = []; 
checked: boolean = false;
adminUsers = signal<UserResponse[]>([]);
Employees = signal<UserResponse[]>([]);
selectedCount: number = 0;
  constructor(
      private toastr: ToastrService,
      private AdminService: AdminService,
       private fetchResource: FetchResource
    ) {}

    // Methods 

    async ngOnInit(): Promise<void> {
    const users = await this.loadUsers('admin');
    this.adminUsers.set(users);
  }
   async loadUsers(role: string): Promise<UserResponse[]> {
  try {
    const result = await this.fetchResource.fetch<{ users: UserResponse[] }>(
      this.AdminService.getUserByRole(role)
    );

    if (result !== null && result !== undefined) {
      const users = (result.users || []).map(user => ({
        ...user,
        isAdmin: user.role.toLowerCase() === 'admin'
      }));

      if (users.length === 0) {
        this.toastr.warning('No users found with the specified role', 'Warning', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          progressBar: true,
          closeButton: true
        });
      } else {
        this.toastr.success('Users loaded successfully', 'Success', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          progressBar: true,
          closeButton: true
        });
      }

      return users; // return the list
    } else {
      const error = this.fetchResource.error();
      if (error && typeof error === 'object' && error.message) {
        this.toastr.error(error.message, 'Error');
      }
      return []; // return empty list on failure
    }
  } catch (error) {
    this.toastr.error('Failed to load employees', 'Error');
    return []; // return empty list on error
  }
}


async AssignAdmin() {
    const users = await this.loadUsers(Role.Employee);
    this.Employees.set(users);
  }
  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }
 

onToggle(user: any) {
  if (user.isAdmin) {
    this.selectedCount++;
    this.toastr.success(`${user.name} selected for admin role`);
      if (!this.selectedUserIds.includes(user.id)) {
      this.selectedUserIds.push(user.id);
    }
    } else {
    this.selectedCount--;
    this.toastr.info(`${user.name} deselected for admin role`);
     this.selectedUserIds = this.selectedUserIds.filter(id => id !== user.id);
  }
}

saveChanges() {
  
}
 
}
