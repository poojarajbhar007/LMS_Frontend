import { ChangeDetectorRef, Component } from '@angular/core';
import { LeaveSummary } from "../leave-summary/leave-summary";
import { TeamLeave } from "../team-leave/team-leave";
import { UpcomigHolidays } from "../upcomig-holidays/upcomig-holidays";
import { CookieService } from 'ngx-cookie-service';
import { RouterModule } from '@angular/router';
import { EmployeeModuleService } from '../../shared/services/core-services/employee-module-service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { GET_EMPLOYEE_LEAVE } from '../../shared/constants/urls';
import { LeaveStat } from '../../shared/models/employee-leaveModels/leave';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-home',
  imports: [LeaveSummary, TeamLeave, UpcomigHolidays,RouterModule,CommonModule ],
  templateUrl: './employee-home.html',
  styleUrl: './employee-home.css'
})
export class EmployeeHome {

  currentUser = 'Employee';
  leaveStat :any;
  leaveStats: LeaveStat[] = [];


   constructor(
    private cookieService: CookieService,
    ) {}

  ngOnInit(): void {
        const user = this.cookieService.get('loggedInUser');
    if(user) {
      this.currentUser = JSON.parse(user).name;
    } else {
      this.currentUser = 'Employee';
    }
  

  }




}
