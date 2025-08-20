import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EmployeeModuleService } from '../../shared/services/core-services/employee-module-service';
import { map, Observable, tap } from 'rxjs';
import { Holiday } from '../../shared/models/employee-leaveModels/leave';

@Component({
  selector: 'app-upcomig-holidays',
  imports: [CommonModule],
  templateUrl: './upcomig-holidays.html',
  styleUrl: './upcomig-holidays.css'
})
export class UpcomigHolidays {

  filteredHoliday$: Observable<Holiday[]> | undefined;

  constructor( private _holidaySerivce:EmployeeModuleService
  ){
    
    this.filteredHoliday$ =  this._holidaySerivce.holiday$.pipe(tap(h=>console.log(h,'h')),  map(holidays => holidays.filter(
      h => new Date(h.date).getMonth() + 1 === new Date().getMonth() + 1) ),tap(h => console.log(h ,"filterdata" )) )
      // .subscribe()
      
  }


}
