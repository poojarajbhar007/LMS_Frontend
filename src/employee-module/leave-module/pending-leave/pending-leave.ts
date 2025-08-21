import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Leave, LeaveHistory } from '../../../shared/models/employee-leaveModels/leave';
import { Router } from '@angular/router';
import { EmployeeModuleService } from '../../../shared/services/core-services/employee-module-service';
import { BehaviorSubject, filter, finalize, map, Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-pending-leave',
  imports: [CommonModule],
  templateUrl: './pending-leave.html',
  styleUrl: './pending-leave.css'
})
export class PendingLeave implements OnInit {

  leavesData : LeaveHistory[] | undefined;
  leaveData$!: Observable<LeaveHistory[]>;
  isDisabled:boolean = false;

  constructor(private router:Router,
     private _leaveService:EmployeeModuleService,
    private toastr: ToastrService ){

   
  }
  ngOnInit(): void {
    this.leaveData$ = this._leaveService.leaveHistory$.pipe(map(res => res.filter(item => item.status === 'pending') ) )  ;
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
      type: 'Casual  Leave',
      session: '15/04/2025 - 17/04/2025',
      appliedOn: '15/04/2025',
      duration: '2 days',
      pendingWith: 'Rob',
      status: 'Pending',
      reason: 'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.'
    }
  ];




  goToDetail(leaveId:  number) {
  this.router.navigate(['/employee-dashboard/leave/pending', leaveId]);
}

 withdrawLeave(id: number) {
    this.isDisabled = true;
    this._leaveService.withdrawLeave(id).pipe(finalize(() =>this.isDisabled = false)).subscribe({
      next: (res: any) => {
        console.log('Leave rejected', res);
        this.toastr.success('Leave withdrawn successfuly');
        this._leaveService.getLeavesHistory(); // refresh list
      },
      error: (err: any) => console.error('Error rejecting leave', err)
    });
  }

}
