import { Component, ElementRef, ViewChild } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import {MatSidenavModule} from '@angular/material/sidenav';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { CookieService } from 'ngx-cookie-service';
import { COMPANY_BANNER } from '../../shared/constants/imagePath';
import { MatMenuModule } from '@angular/material/menu';
import { EmployeeModuleService } from '../../shared/services/core-services/employee-module-service';




@Component({
  selector: 'app-employee-dashboard',
  imports: [
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    RouterOutlet,CommonModule,RouterModule,MatMenuModule ],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  @ViewChild('myDropdown') dropdown!: ElementRef;
  currentUser = 'Employee';
  companyBanner = '';
  isSidebarOpen = true;
  collapsed = false;
  dropdownOpen = false;


   constructor(
    private toastr: ToastrService,
    public router: Router,
    private cookieService: CookieService,
    private _leaveService:EmployeeModuleService
  ) { }

  ngOnInit(): void {
    this.companyBanner = COMPANY_BANNER;
    const user = this.cookieService.get('loggedInUser');
    if(user) {
      this.currentUser = JSON.parse(user).name;
    } else {
      this.currentUser = 'Employee';
    }
    this._leaveService.fetchEmployeeLeave()
    this._leaveService.fetchCompanyHolidays()
    this._leaveService.getLeavesHistory()
    this._leaveService.loadEmployeeAndManager()
    this._leaveService.getTeamLeaveHistory()
  }


toggleDropdown() {
  this.dropdownOpen = !this.dropdownOpen;
}

  

toggleSidebar(): void {
  this.collapsed = !this.collapsed;
}

leaveExpanded = false;

toggleLeaveDropdown() {
  this.leaveExpanded = !this.leaveExpanded;
}

 getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }


  logout(): void {
    this.cookieService.deleteAll();
    this.toastr.success('Logged out successfully', 'Success');
    this.router.navigate(['/login']);
  }

  toggleDropdowns() {
    this.dropdown.nativeElement.classList.toggle('show');
  }

}
