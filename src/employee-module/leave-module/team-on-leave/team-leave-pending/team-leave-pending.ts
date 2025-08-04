import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Leave } from '../../../../shared/models/employee-leaveModels/leave';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team-leave-pending',
  imports: [CommonModule],
  templateUrl: './team-leave-pending.html',
  styleUrl: './team-leave-pending.css'
})
export class TeamLeavePending {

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
        pendingWith: 'Rob',
        status: 'Pending',
        reason: 'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.'
      }
    ];
  
  
    goToDetail(leaveId: number | string) {
    this.router.navigate(['/employee-dashboard/leave/pending', leaveId]);
  }

}
