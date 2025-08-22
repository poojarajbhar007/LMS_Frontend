import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Leave, LeaveHistory } from '../../../../shared/models/employee-leaveModels/leave';
import { CommonModule } from '@angular/common';
import { EmployeeModuleService } from '../../../../shared/services/core-services/employee-module-service';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-team-leave-history',
  imports: [CommonModule],
  templateUrl: './team-leave-history.html',
  styleUrl: './team-leave-history.css'
})
export class TeamLeaveHistory {

  leavesData : LeaveHistory[] | undefined;
  leaveData$!: Observable<LeaveHistory[]>;
  constructor(private router:Router, private _leaveService:EmployeeModuleService ){

  
 }
 ngOnInit(): void {
   this.leaveData$ = this._leaveService.teamLeaveHistory$.pipe(map(res => res.filter(item => item.status !== 'pending') ) )  ;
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
  
  
  getStatusClass(status: string): string {
  switch (status) {
    case 'approved':
      return 'status-approved';
    case 'rejected':
      return 'status-rejected';
    case 'pending':
      return 'status-pending';
    case 'cancelled':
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
  this.router.navigate(['/employee-dashboard/team-leave/history', leaveId]);
}

}
