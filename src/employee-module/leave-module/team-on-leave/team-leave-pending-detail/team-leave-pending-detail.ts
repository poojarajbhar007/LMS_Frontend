import { Component, OnInit } from '@angular/core';
import { LeaveHistory } from '../../../../shared/models/employee-leaveModels/leave';
import { ActivatedRoute } from '@angular/router';
import { EmployeeModuleService } from '../../../../shared/services/core-services/employee-module-service';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team-leave-pending-detail',
  imports: [CommonModule],
  templateUrl: './team-leave-pending-detail.html',
  styleUrl: './team-leave-pending-detail.css'
})
export class TeamLeavePendingDetail implements OnInit {

  leaveData$!: Observable<LeaveHistory | undefined>;
  
  
    constructor(private route: ActivatedRoute, private _leaveService:EmployeeModuleService ) {}
  
  ngOnInit() {
    const leaveId = this.route.snapshot.paramMap.get('id') ;
    console.log('Leave ID:', leaveId);
    // Use leaveId to fetch detail data
    if(leaveId){
     this.leaveData$ =  this._leaveService.teamLeaveHistory$.pipe(map((res:LeaveHistory[]) => res.find(leave => leave.id == Number(leaveId ))))
      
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
