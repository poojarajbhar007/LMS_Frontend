import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Leave, LeaveHistory } from '../../../shared/models/employee-leaveModels/leave';
import { Router } from '@angular/router';
import { EmployeeModuleService } from '../../../shared/services/core-services/employee-module-service';
import { BehaviorSubject, filter, finalize, map, Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MessageDialog } from '../../message-dialog/message-dialog';

@Component({
  selector: 'app-pending-leave',
  imports: [CommonModule,MatDialogModule ],
  templateUrl: './pending-leave.html',
  styleUrl: './pending-leave.css'
})
export class PendingLeave implements OnInit {

  leavesData : LeaveHistory[] | undefined;
  leaveData$!: Observable<LeaveHistory[]>;
  // isDisabled:boolean = false;
  isDisabled = signal(false)

  constructor(private router:Router,
     private _leaveService:EmployeeModuleService,
    private toastr: ToastrService ,
    private dialogRef:MatDialog
  ){

   
  }
  ngOnInit(): void {
    this.leaveData$ = this._leaveService.leaveHistory$.pipe(map(res => res.filter(item => item.status === 'pending') ) )  ;
  }



  goToDetail(leaveId:  number) {
  this.router.navigate(['/employee-dashboard/leave/pending', leaveId]);
}

 withdrawLeave(id: number) {

    this.isDisabled.set(true)
    this._leaveService.withdrawLeave(id).pipe(finalize(() =>this.isDisabled.set(false))).subscribe({
      next: (res: any) => {
        console.log('Leave rejected', res);
        this.toastr.success('Leave withdrawn successfuly');
        this._leaveService.getLeavesHistory(); // refresh list
      },
      error: (err: any) => console.error('Error rejecting leave', err)
    });
  }


  openDialog(id: number) {
    const dialog = this.dialogRef.open(MessageDialog, {
      data: { title: 'Confirmation message', msg: false },
      width: '400px',
      panelClass: 'no-radius-dialog'
    })

    dialog.afterClosed().subscribe((result: { msg: String, submit: Boolean }) => {
      if (result.submit) {
        this.withdrawLeave(id)
      }
    })
  }

}
