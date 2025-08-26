import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { combineLatest, map, Observable } from 'rxjs';
import { LeaveHistory } from '../../../shared/models/employee-leaveModels/leave';
import { EmployeeModuleService } from '../../../shared/services/core-services/employee-module-service';

@Component({
  selector: 'app-history-leave-detail',
  imports: [CommonModule],
  templateUrl: './history-leave-detail.html',
  styleUrl: './history-leave-detail.css'
})
export class HistoryLeaveDetail {

  leaveData$!: Observable<LeaveHistory | undefined>;
  balance$!: Observable<number | undefined>;

  appliedDate = new Date('2025-07-09');
  approver = 'John Doe';

  approvalDate = '09 July, 2025';
  approvalTime = '11:11 PM';



  // leave = {
  //   fromDate: new Date('2025-07-10'),
  //   toDate: new Date('2025-07-10'),
  //   duration: '01',
  //   session1: 1,
  //   session2: 2,
  //   balance: '01',
  //   type: 'Casual Leave - CL',
  //   reason:
  //     'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.',
  //   contact: '67XXXXXXXX',
  //   attachment: {
  //     name: 'medical.certificate.pdf',
  //     size: '145 KB · PDF document',
  //     url: '/assets/files/medical.certificate.pdf',
  //   },
  //   ccRecipients: [
  //     'Olivia Martin(AL075)',
  //     'Olivia Martin(AL075)',
  //     'Olivia Martin(AL075)',
  //     'Olivia Martin(AL075)',
  //   ],
  // };


  constructor(private route: ActivatedRoute, private _leaveService:EmployeeModuleService ) {}

  ngOnInit() {
    const leaveId = this.route.snapshot.paramMap.get('id') ;
    console.log('Leave ID:', leaveId);
    if(leaveId){
     this.leaveData$ =  this._leaveService.leaveHistory$.pipe(map((res:LeaveHistory[]) => res.find(leave => leave.id == Number(leaveId ))))
      
    }

    this.balance$ = combineLatest([this.leaveData$, this._leaveService.leave$]).pipe(
          map(([history, stats]) => {
            console.log(stats)
            if (!history) return undefined;
            const stat = stats.find(s => Number(s.leave_type_id) === history.leave_type_id);
            return  Number(stat?.remaining); // <-- balance comes here
          })
        );
}



parseCC(cc: string | null | undefined): string[] {
  if (!cc) return []; // handle null
  try {
    return JSON.parse(cc);  // convert string → array
  } catch (e) {
    console.error("Invalid CC format", e);
    return [];
  }
}

}
