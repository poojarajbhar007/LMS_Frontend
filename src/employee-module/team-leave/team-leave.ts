import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface LeaveRequest {
  name: string;
  empId: string;
  leaveType: string;
  code: string;
  duration: string;
  period: string;
  status: 'Pending' | 'Approved';
}

@Component({
  selector: 'app-team-leave',
  imports: [CommonModule],
  templateUrl: './team-leave.html',
  styleUrl: './team-leave.css'
})
export class TeamLeave {

  requests: LeaveRequest[] = [
    {
      name: 'Robin Singh',
      empId: 'EMP001',
      leaveType: 'Casual Leave',
      code: 'CL',
      duration: '3 Days',
      period: '04 Jun 2024 – 06 Jun 2025',
      status: 'Pending',
    },
    {
      name: 'Olivia Martin',
      empId: 'EMP001',
      leaveType: 'Sick Leave',
      code: 'SL',
      duration: '3 Days',
      period: '04 Jun 2024 – 06 Jun 2025',
      status: 'Approved',
    }
  ];


  getInitials(name: string): string {
  if (!name) return '';
  return name
    .split(' ')
    .map(n => n.charAt(0))
    .join('')
    .toUpperCase();
}

}
