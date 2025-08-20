import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EmployeeModuleService } from '../../../shared/services/core-services/employee-module-service';
import { LeaveHistory } from '../../../shared/models/employee-leaveModels/leave';
import { filter, map, Observable } from 'rxjs';

@Component({
  selector: 'app-pending-leave-detail',
  imports: [CommonModule],
  templateUrl: './pending-leave-detail.html',
  styleUrl: './pending-leave-detail.css'
})
export class PendingLeaveDetail {

  leaveData$!: Observable<LeaveHistory | undefined>;


  constructor(private route: ActivatedRoute, private _leaveService:EmployeeModuleService ) {}

ngOnInit() {
  const leaveId = this.route.snapshot.paramMap.get('id') ;
  console.log('Leave ID:', leaveId);
  // Use leaveId to fetch detail data
  if(leaveId){
   this.leaveData$ =  this._leaveService.leaveHistory$.pipe(map((res:LeaveHistory[]) => res.find(leave => leave.id == Number(leaveId ))))
    
  }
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
