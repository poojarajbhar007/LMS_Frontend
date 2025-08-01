import { Component, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterOutlet } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { COMPANY_BANNER } from '../../shared/constants/imagePath';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, 
    FormsModule,
    MatIconModule,
    RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  standalone: true
})
export class Dashboard implements OnInit {
  currentUser = 'Admin';
  companyBanner = '';
  showProfileDropdown = false;
  isSidebarCollapsed = false; 
  
  menuItems = [
    { icon: 'Dashboard', name: 'Dashboard', active: true },
    { icon: 'Employee', name: 'Employee Management', active: false },
    { icon: 'Admin', name: 'Admin Management', active: false },
    { icon: 'Leave', name: 'Leave Management', active: false },
    { icon: 'Calender', name: 'Holiday Management', active: false },
    { icon: 'Report', name: 'Reports & Analytics', active: false },
    { icon: 'Notification', name: 'Notifications', active: false },
    { icon: 'Settings', name: 'Settings', active: false }
  ];

  constructor(
    private toastr: ToastrService,
    public router: Router,
    private cookieService: CookieService,
  ) { }

  ngOnInit(): void {
    this.companyBanner = COMPANY_BANNER;
    const user = this.cookieService.get('loggedInUser');
    if(user) {
      this.currentUser = JSON.parse(user).name;
    } else {
      this.currentUser = 'Admin';
    }

    const currentUrl = this.router.url;
    this.menuItems.forEach(item => {
      if (
        (item.name === 'Dashboard' && (/^\/dashboard(\/home)?\/?$/.test(currentUrl))) ||
        (item.name === 'Employee Management' && currentUrl.startsWith('/dashboard/employee')) ||
        (item.name === 'Admin Management' && currentUrl.startsWith('/dashboard/admin')) ||
        (item.name === 'Leave Management' && currentUrl.startsWith('/dashboard/leave')) ||
        (item.name === 'Holiday Management' && currentUrl.startsWith('/dashboard/holiday')) ||
        (item.name === 'Reports & Analytics' && currentUrl.startsWith('/dashboard/reports')) ||
        (item.name === 'Notifications' && currentUrl.startsWith('/dashboard/notifications')) ||
        (item.name === 'Settings' && currentUrl.startsWith('/dashboard/settings'))
      ) {
        item.active = true;
      } else {
        item.active = false;
      }
    });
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
          } else {
            if(this.getActiveMenuItemName() !== 'Employee Management') {
              this.toastr.error('Failed to load Employee Management', 'Navigation Error');
            }
          }
        });
      }
      if (item.name === 'Admin Management') {
        this.router.navigate(['/dashboard/admin']).then(success => {
          if (success) {
          } else {
            this.toastr.error('Failed to load Admin Management', 'Navigation Error');
          }
        });
      }
        if (item.name === 'Leave Management') {
        this.router.navigate(['/dashboard/leave']).then(success => {
          if (success) {
          } else {
            this.toastr.error('Failed to load Admin Management', 'Navigation Error');
          }
        });
      }
      if (item.name === 'Admin Management') {
        this.router.navigate(['/dashboard/admin']).then(success => {
          if (success) {
          } else {
            this.toastr.error('Failed to load Admin Management', 'Navigation Error');
          }
        });
      }
        if (item.name === 'Leave Management') {
        this.router.navigate(['/dashboard/leave']).then(success => {
          if (success) {
          } else {
            this.toastr.error('Failed to load Admin Management', 'Navigation Error');
          }
        });
      }
      if (item.name === 'Admin Management') {
        this.router.navigate(['/dashboard/admin']).then(success => {
          if (success) {
          } else {
            this.toastr.error('Failed to load Admin Management', 'Navigation Error');
          }
        });
      }
        if (item.name === 'Leave Management') {
        this.router.navigate(['/dashboard/leave']).then(success => {
          if (success) {
          } else {
            this.toastr.error('Failed to load Admin Management', 'Navigation Error');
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
    this.showProfileDropdown = !this.showProfileDropdown;
  }

  logoutAndCloseDropdown(): void {
    this.showProfileDropdown = false;
    this.logout();
  }

  viewNotifications(): void {
    this.toastr.info('Notifications clicked', 'Info');
  }

  getActiveMenuItemName(): string {
    const activeItem = this.menuItems.find(item => item.active);
    return activeItem ? activeItem.name : 'Dashboard';
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}
