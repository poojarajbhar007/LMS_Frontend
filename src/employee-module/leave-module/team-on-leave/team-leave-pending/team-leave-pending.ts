import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Leave, LeaveHistory } from '../../../../shared/models/employee-leaveModels/leave';
import { CommonModule } from '@angular/common';
import { EmployeeModuleService } from '../../../../shared/services/core-services/employee-module-service';
import { finalize, map, Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { MessageDialog } from '../../../message-dialog/message-dialog';

@Component({
  selector: 'app-team-leave-pending',
  imports: [CommonModule],
  templateUrl: './team-leave-pending.html',
  styleUrl: './team-leave-pending.css'
})
export class TeamLeavePending {

  leavesData : LeaveHistory[] | undefined;
  leaveData$!: Observable<LeaveHistory[]>;
  isDisabled = signal(false);

  constructor(private router:Router, 
  private _leaveService:EmployeeModuleService,
  private toastr: ToastrService,
  private dialogRef:MatDialog ){}


  ngOnInit(): void {
    this.leaveData$ = this._leaveService.teamLeaveHistory$.pipe(map(res => res.filter(item => item.status === 'pending') ) )  ;
  }  


  openConfirmationDialog(id: number, action: 'approve' | 'reject') {
    const dialog = this.dialogRef.open(MessageDialog, {
      data: { title: `Confirm ${action} leave?`, msg: true },
      width: '450px',
      panelClass: 'no-radius-dialog'
    });

    dialog.afterClosed().subscribe((result?: { msg?: string, submit: boolean }) => {
      if (result?.submit) {
        if (action === 'approve') {
          this.approveLeave(id, result?.msg );
        } else {
          this.rejectLeave(id);
        }
      }
    });
  }

  
  approveLeave(id: number,managerComment?:string ) {
    this.isDisabled.set(true);
    this._leaveService.updateLeaveStatus(id, 'approved',managerComment ).pipe(finalize(()=>{this.isDisabled.set(false)})).subscribe({
      next: res => {
        console.log('Leave approved', res);
        this.toastr.success('Leave approved successfully');

        this._leaveService.getTeamLeaveHistory(); // refresh list
      },
      error: err => console.error('Error approving leave', err)
    });
  }


  rejectLeave(id: number,managerComment?:string) {
    this._leaveService.updateLeaveStatus(id, 'rejected',managerComment).subscribe({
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
