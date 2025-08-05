import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LeaveSummary } from "../../leave-summary/leave-summary";

@Component({
  selector: 'app-leave-balance',
  imports: [CommonModule, LeaveSummary],
  templateUrl: './leave-balance.html',
  styleUrl: './leave-balance.css'
})
export class LeaveBalance {
 
calcCircumference(radius: number): number {
  return 2 * Math.PI * radius;
}

calcOffset(remaining: number, total: number, radius: number): number {
  const percentUsed = 1 - remaining / total;
  return percentUsed * this.calcCircumference(radius);
}

   total = 13;
  used = 7;
  get remaining() {
    return this.total - this.used;
  }
  get remainingPercent() {
    return ((this.remaining / this.total) * 100).toFixed(2);
  }

  leaveStats = [
  {
    type: 'Casual Leave',
    code: 'CL',
    color: '#e91e63', // Pink
    background: '#fff0f3',
    used: 4,
    total: 10
  },
  {
    type: 'Sick Leave',
    code: 'SL',
    color: '#2196f3', // Blue
    background: '#e3f2fd',
    used: 2,
    total: 8
  },
  {
    type: 'Earned Leave',
    code: 'EL',
    color: '#4caf50', // Green
    background: '#e8f5e9',
    used: 8,
    total: 12
  }
];

importantNotes: string[] = [
  'Annual leave can be carried forward to the next year (maximum 5 days)',
  'Sick leave cannot be carried forward and will reset at the end of the year',
  'Casual leave must be used within the current year',
  'Leave applications should be submitted at least 24 hours in advance'
];

getRemaining(leave: any): number {
  return leave.total - leave.used;
}

getRemainingPercent(leave: any): string {
  const remaining = leave.total - leave.used;
  const percent = (remaining / leave.total) * 100;
  return `${percent}, 100`;
}


//code need to remove later as this code is part of alternate design which need to remove later

}
