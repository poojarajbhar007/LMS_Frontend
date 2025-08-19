import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Leave, LeaveHistory } from '../../../shared/models/employee-leaveModels/leave';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { EmployeeModuleService } from '../../../shared/services/core-services/employee-module-service';

@Component({
  selector: 'app-history-leave',
  imports: [CommonModule],
  templateUrl: './history-leave.html',
  styleUrl: './history-leave.css'
})
export class HistoryLeave {

   leavesData : LeaveHistory[] | undefined;
   leaveData$!: Observable<LeaveHistory[]>;
   constructor(private router:Router, private _leaveService:EmployeeModuleService ){
 
    
   }
   ngOnInit(): void {
     this.leaveData$ = this._leaveService.leaveHistory$.pipe(map(res => res.filter(item => item.status !== 'pending') ) )  ;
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
  this.router.navigate(['/employee-dashboard/leave/history', leaveId]);
}

}
