import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Leave } from '../../../shared/models/employee-leaveModels/leave';
import { Router } from '@angular/router';

@Component({
  selector: 'app-history-leave',
  imports: [CommonModule],
  templateUrl: './history-leave.html',
  styleUrl: './history-leave.css'
})
export class HistoryLeave {

  constructor(private router:Router){

  }

  leaves: Leave[] = [
      {
        type: 'Sick Leave',
        session: '15/04/2025 - 17/04/2025',
        appliedOn: '15/04/2025',
        duration: '2 days',
        pendingWith: 'John Doe',
        status: 'Pending',
        reason: 'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.'
      },
      {
        type: 'Sick Leave',
        session: '15/04/2025 - 17/04/2025',
        appliedOn: '15/04/2025',
        duration: '2 days',
        pendingWith: '',
        status: 'Approved',
        reason: 'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.'
      }
    ];
  
  
  //   getStatusColor(status: string): string {
  //   switch (status) {
  //     case 'Approved':
  //       return '#d4edda'; // light green
  //     case 'Rejected':
  //       return '#f8d7da'; // light red
  //     case 'Pending':
  //       return '#fff3cd'; // light yellow
  //     case 'Cancelled':
  //       return '#e2e3e5'; // light gray
  //     default:
  //       return '#f0f0f0'; // fallback color
  //   }
  // }


  getStatusClass(status: string): string {
  switch (status) {
    case 'Approved':
      return 'status-approved';
    case 'Rejected':
      return 'status-rejected';
    case 'Pending':
      return 'status-pending';
    case 'Cancelled':
      return 'status-cancelled';
    default:
      return 'status-default';
  }
}

  
   expandedIndex: number | null = null;
  
    toggleExpand(index: number) {
      this.expandedIndex = this.expandedIndex === index ? null : index;
    }

goToDetail(leaveId: number | string) {
  this.router.navigate(['/employee-dashboard/leave/history', leaveId]);
}

}
