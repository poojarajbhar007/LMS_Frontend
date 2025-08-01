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
    private http:HttpClient,
    private _leaveService:EmployeeModuleService,
    private cd: ChangeDetectorRef,

    ) { 
          this._leaveService.getleave()  
    }

  ngOnInit(): void {
        const user = this.cookieService.get('loggedInUser');
    if(user) {
      this.currentUser = JSON.parse(user).name;
    } else {
      this.currentUser = 'Employee';
    }
  

   
    // this.getleave()
    // this._leaveService.getleave()
  }


  getleave(){

  const user = this.cookieService.get('loggedInUser') ;
  const token = JSON.parse(user).token
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json'
  });

  this.http.get<{success:boolean,data:LeaveStat[]}>( GET_EMPLOYEE_LEAVE, { headers })
    .subscribe({
      next: (res) => {
        const data = res.data;
        this.leaveStats = [...data];
        this.cd.detectChanges();
         
        console.log('✅ Success:', res)},
      error: (err) => console.error('❌ Error:', err)
    });

  }




}
