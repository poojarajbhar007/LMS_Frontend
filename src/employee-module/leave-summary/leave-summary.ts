import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { LeaveStat } from '../../shared/models/employee-leaveModels/leave';
import { EmployeeModuleService } from '../../shared/services/core-services/employee-module-service';
import { Observable } from 'rxjs';

export interface LeaveCard {
  type: string;
  count: number;
  total: number;
  used: number;
  remaining: number;
  code: string;
  color: string;
}


@Component({
  selector: 'app-leave-summary',
  imports: [CommonModule],
  templateUrl: './leave-summary.html',
  styleUrl: './leave-summary.css'
})
export class LeaveSummary  implements OnInit {


// @Input() leaveCards: LeaveStat[] = [];
  leaveCards :LeaveStat[] =[];
  leaveData$ :Observable<any> | undefined;

constructor( private _leaveService:EmployeeModuleService){

}

ngOnInit(): void {
    this.leaveData$ = this._leaveService.leave$;
  // this._leaveService.getleave()
}



//   leaveCards: LeaveCard[] = [
//     { type: 'Casual Leave', count: 6, total: 20, used: 14, remaining: 6, code: 'CL', color: '#f44336' },
//     { type: 'Sick Leave', count: 2, total: 10, used: 14, remaining: 6, code: 'SL', color: '#fbc02d' },
//     { type: 'Earned Leave', count: 2, total: 5, used: 14, remaining: 6, code: 'EL', color: '#2196f3' },
//   ];
// }

}
