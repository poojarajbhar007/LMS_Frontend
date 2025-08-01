import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-management',
  imports: [ 
    FormsModule ,CommonModule  ],
  templateUrl: './admin-management.html',
  styleUrl: './admin-management.css'
})
export class AdminManagement {
  // define variables
selectedUserIds: number[] = []; 
checked: boolean = false;
 users = [
  { id: 1, name: 'John Doe', email: 'john@email.com', isAdmin: false },
  { id: 2, name: 'Jane Smith', email: 'jane@email.com', isAdmin: false },
];
selectedCount: number = 0;
  constructor(
      private toastr: ToastrService
    ) {}

    // Methods 
AssignAdmin() {
    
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
  console.log('Saving:', this.users);
  this.toastr.success('Changes saved successfully!', 'Success', {
    timeOut: 4000,
    positionClass: 'toast-bottom-right',
    progressBar: true,
    closeButton: true
  });
  this.selectedCount = 0; // Reset selected count after saving
  // Loop over users and send changes to API
}
 
}
