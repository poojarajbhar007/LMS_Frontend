import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LeaveTypes } from "./leave-types/leave-types";

@Component({
  selector: 'app-leave-management',
  imports: [RouterModule, LeaveTypes, CommonModule],
  templateUrl: './leave-management.html',
  styleUrl: './leave-management.css'
})
export class LeaveManagement {
  selectedPage = 'leaveType'; // default page shown

  selectPage(page: string, event: Event) {
    event.preventDefault(); // prevent page reload on click
    this.selectedPage = page;
  }
}
