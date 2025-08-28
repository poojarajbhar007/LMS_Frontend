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

  constructor(private route: ActivatedRoute, private _leaveService:EmployeeModuleService ) {}

  ngOnInit() {
    const leaveId = this.route.snapshot.paramMap.get('id') ;
    console.log('Leave ID:', leaveId);
    if(leaveId){
     this.leaveData$ =  this._leaveService.leaveHistory$.pipe(map((res:LeaveHistory[]) => res.find(leave => leave.id == Number(leaveId ))))
      
    }

    this.balance$ = combineLatest([this.leaveData$, this._leaveService.leave$]).pipe(
          map(([history, stats]) => {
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
