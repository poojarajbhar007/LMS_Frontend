import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface Holiday {
  name: string;
  date: string;
  type: string;
}

@Component({
  selector: 'app-upcomig-holidays',
  imports: [CommonModule],
  templateUrl: './upcomig-holidays.html',
  styleUrl: './upcomig-holidays.css'
})
export class UpcomigHolidays {

    holidays: Holiday[] = [
    { name: 'Independence Day', date: 'Friday, August 15, 2025', type: 'General Holiday' },
    { name: 'Independence Day', date: 'Friday, August 15, 2025', type: 'General Holiday' },
    { name: 'Independence Day', date: 'Friday, August 15, 2025', type: 'General Holiday' },
  ];

}
