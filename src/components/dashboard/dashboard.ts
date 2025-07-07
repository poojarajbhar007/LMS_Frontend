import { Component, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterOutlet } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { COMPANY_BANNER } from '../../shared/constants/imagePath';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, 
    FormsModule,
    RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  standalone: true
})
export class Dashboard implements OnInit {
  currentUser = 'Admin';
  companyBanner = '';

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
    public router: Router,
    private cookieService: CookieService,
  ) { }

  ngOnInit(): void {
    this.companyBanner = COMPANY_BANNER;
  }

  addNewEmployee(): void {
    this.toastr.info('Add New Employee feature clicked', 'Info');
  }

  selectMenuItem(item: any): void {
    this.menuItems.forEach(menuItem => menuItem.active = false);
    item.active = true;
    
    if(item.name === 'Dashboard') {
      this.router.navigate(['/dashboard']);
    } 
    else {
      
      if (item.name === 'Employee Management') {
        this.router.navigate(['/dashboard/employee']).then(success => {
          if (success) {
            this.toastr.success('Employee Management loaded', 'Navigation');
          } else {
            this.toastr.error('Failed to load Employee Management', 'Navigation Error');
          }
        });
      }
    }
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

  getActiveMenuItemName(): string {
    const activeItem = this.menuItems.find(item => item.active);
    return activeItem ? activeItem.name : 'Dashboard';
  }
}
