import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { COMPANY_BANNER } from '../../shared/constants/imagePath';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, MatDatepickerModule, MatInputModule, MatFormFieldModule, MatNativeDateModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  standalone: true
})
export class Dashboard implements OnInit {
  currentUser = 'Admin';
  currentDate = new Date();
  companyBanner = '';
  selectedDate = new Date();
  minDate = new Date(2020, 0, 1);
  maxDate = new Date(2030, 11, 31);

  
  keyMetrics = [
    { icon: 'fa-users', title: 'Total Employees', value: '124', change: '+12% from last month', color: 'bg-red-50' },
    { icon: 'fa-file-text', title: 'Leave Requests', value: '82', change: '+5% this week', color: 'bg-purple-50' },
    { icon: 'fa-clock', title: 'Pending Approvals', value: '12', change: 'Needs attention', color: 'bg-orange-50' },
    { icon: 'fa-check-circle', title: 'Approval Rate', value: '96%', change: 'This month', color: 'bg-pink-50' }
  ];

  recentJoiners = [
    { name: 'Olivia Martin', email: 'xyz@email.com', date: 'Jun 10' },
    { name: 'Olivia Martin', email: 'xyz@email.com', date: 'Jun 10' },
    { name: 'Olivia Martin', email: 'xyz@email.com', date: 'Jun 10' },
    { name: 'Olivia Martin', email: 'xyz@email.com', date: 'Jun 10' }
  ];

  leaveTypes = [
    { type: 'Casual Leave', days: 12, color: 'bg-blue-500' },
    { type: 'Sick Leave', days: 5, color: 'bg-yellow-500' },
    { type: 'Earned Leave', days: 8, color: 'bg-green-500' }
  ];

  eventsInJune = [
    { name: "John Doe's Birthday", date: '28 Saturday' },
    { name: "John Doe's Birthday", date: '28 Saturday' }
  ];

  menuItems = [
    { icon: 'fa-tachometer-alt', name: 'Dashboard', active: true },
    { icon: 'fa-users', name: 'Employee Management', active: false },
    { icon: 'fa-user-shield', name: 'Admin Management', active: false },
    { icon: 'fa-calendar-check', name: 'Leave Management', active: false },
    { icon: 'fa-calendar', name: 'Holiday Management', active: false },
    { icon: 'fa-chart-bar', name: 'Reports & Analytics', active: false },
    { icon: 'fa-bell', name: 'Notifications', active: false },
    { icon: 'fa-cog', name: 'Settings', active: false }
  ];

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private cookieService: CookieService
  ) { }

  ngOnInit(): void {
    this.companyBanner = COMPANY_BANNER;
    this.toastr.success('Welcome to your dashboard!', 'Success');
  }

  addNewEmployee(): void {
    this.toastr.info('Add New Employee feature clicked', 'Info');
  }

  selectMenuItem(item: any): void {
    this.menuItems.forEach(menuItem => menuItem.active = false);
    item.active = true;
    this.toastr.info(`Navigated to ${item.name}`, 'Navigation');
  }

  logout(): void {
    this.cookieService.deleteAll();
    this.toastr.success('Logged out successfully', 'Success');
    this.router.navigate(['/login']);
  }

  viewProfile(): void {
    this.toastr.info('Profile view clicked', 'Info');
  }

  viewNotifications(): void {
    this.toastr.info('Notifications clicked', 'Info');
  }

  onDateChange(selectedDate: Date | null): void {
    if (selectedDate) {
      this.selectedDate = selectedDate;
      this.toastr.success(`Selected date: ${selectedDate.toDateString()}`, 'Date Selected');
    }
  }

  setToday(): void {
    this.selectedDate = new Date();
    this.onDateChange(this.selectedDate);
  }

  setNextWeek(): void {
    this.selectedDate = new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000);
    this.onDateChange(this.selectedDate);
  }

  setNextMonth(): void {
    this.selectedDate = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1);
    this.onDateChange(this.selectedDate);
  }
}
