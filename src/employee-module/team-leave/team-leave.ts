import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LeaveHistory } from '../../shared/models/employee-leaveModels/leave';
import { finalize, map, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { EmployeeModuleService } from '../../shared/services/core-services/employee-module-service';
import { ToastrService } from 'ngx-toastr';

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


  getInitials(name: string | undefined): string {
  if (!name) return '';
  return name
    .split(' ')
    .map(n => n.charAt(0))
    .join('')
    .toUpperCase();
  }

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
