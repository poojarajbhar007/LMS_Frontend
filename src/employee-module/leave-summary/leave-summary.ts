import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface LeaveCard {
  type: string;
  count: number;
  total: number;
  used: number;
  remaining: number;
  code: string;
  color: string;
}


@Component({
  selector: 'app-leave-summary',
  imports: [CommonModule],
  templateUrl: './leave-summary.html',
  styleUrl: './leave-summary.css'
})
export class LeaveSummary {

  leaveCards: LeaveCard[] = [
    { type: 'Casual Leave', count: 6, total: 20, used: 14, remaining: 6, code: 'CL', color: '#f44336' },
    { type: 'Sick Leave', count: 2, total: 10, used: 14, remaining: 6, code: 'SL', color: '#fbc02d' },
    { type: 'Earned Leave', count: 2, total: 5, used: 14, remaining: 6, code: 'EL', color: '#2196f3' },
  ];
}
