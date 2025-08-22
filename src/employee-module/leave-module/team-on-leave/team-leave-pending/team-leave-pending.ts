import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Leave, LeaveHistory } from '../../../../shared/models/employee-leaveModels/leave';
import { CommonModule } from '@angular/common';
import { EmployeeModuleService } from '../../../../shared/services/core-services/employee-module-service';
import { finalize, map, Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-team-leave-pending',
  imports: [CommonModule],
  templateUrl: './team-leave-pending.html',
  styleUrl: './team-leave-pending.css'
})
export class TeamLeavePending {

  leavesData : LeaveHistory[] | undefined;
  leaveData$!: Observable<LeaveHistory[]>;
  isDisabled = false;

  constructor(private router:Router, 
  private _leaveService:EmployeeModuleService,
  private toastr: ToastrService, ){

   
  }
  ngOnInit(): void {
    this.leaveData$ = this._leaveService.teamLeaveHistory$.pipe(map(res => res.filter(item => item.status === 'pending') ) )  ;
  }  

  //  leaves: Leave[] = [
  //     {
  //       type: 'Sick Leave',
  //       session: '15/04/2025 - 17/04/2025',
  //       appliedOn: '15/04/2025',
  //       duration: '2 days',
  //       pendingWith: 'John Doe',
  //       status: 'Pending',
  //       reason: 'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.'
  //     },
  //     {
  //       type: 'Sick Leave',
  //       session: '15/04/2025 - 17/04/2025',
  //       appliedOn: '15/04/2025',
  //       duration: '2 days',
  //       pendingWith: 'Rob',
  //       status: 'Pending',
  //       reason: 'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.'
  //     }
  //   ];
  
  

  approveLeave(id: number) {
    this.isDisabled = true;
    this._leaveService.updateLeaveStatus(id, 'approved').pipe(finalize(()=>this.isDisabled = false)).subscribe({
      next: res => {
        console.log('Leave approved', res);
        this.toastr.success('Leave approved successfully');

        this._leaveService.getTeamLeaveHistory(); // refresh list
      },
      error: err => console.error('Error approving leave', err)
    });
  }

  rejectLeave(id: number) {
    this._leaveService.updateLeaveStatus(id, 'rejected').subscribe({
      next: res => {
        console.log('Leave rejected', res);
        this.toastr.success('Leave rejected successfuly');
        this._leaveService.getTeamLeaveHistory(); // refresh list
      },
      error: (err: any) => console.error('Error rejecting leave', err)
    });
  }

    goToDetail(leaveId: number | string) {
    this.router.navigate(['/employee-dashboard/team-leave/pending', leaveId]);
  }



}
