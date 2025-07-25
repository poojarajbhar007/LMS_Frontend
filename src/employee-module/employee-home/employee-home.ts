import { Component } from '@angular/core';
import { LeaveSummary } from "../leave-summary/leave-summary";
import { TeamLeave } from "../team-leave/team-leave";
import { UpcomigHolidays } from "../upcomig-holidays/upcomig-holidays";
import { CookieService } from 'ngx-cookie-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-employee-home',
  imports: [LeaveSummary, TeamLeave, UpcomigHolidays,RouterModule ],
  templateUrl: './employee-home.html',
  styleUrl: './employee-home.css'
})
export class EmployeeHome {

  currentUser = 'Employee';

   constructor(
    private cookieService: CookieService,
  ) { }

  ngOnInit(): void {
    const user = this.cookieService.get('loggedInUser');
    if(user) {
      this.currentUser = JSON.parse(user).name;
    } else {
      this.currentUser = 'Employee';
    }
  }


}
