import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    FormsModule,
    MatDatepickerModule,
    MatInputModule, 
    MatFormFieldModule, 
    MatNativeDateModule, 
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  selectedDate = new Date();
  minDate = new Date(2020, 0, 1);
  maxDate = new Date(2030, 11, 31);
  currentDate = new Date();
  currentUser = 'Admin';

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

  onDateChange(selectedDate: Date | null): void {
    if (selectedDate) {
      this.selectedDate = selectedDate;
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

  addNewEmployee(): void {
    console.log('Add new employee clicked');
  }
}
