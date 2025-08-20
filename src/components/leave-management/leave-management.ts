import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LeaveTypes } from "./leave-types/leave-types";
import { LeavePolicyConfig } from "./leave-policy-config/leave-policy-config";


@Component({
  selector: 'app-leave-management',
  imports: [RouterModule, LeaveTypes, CommonModule, LeavePolicyConfig],
  templateUrl: './leave-management.html',
  styleUrl: './leave-management.css'
})
export class LeaveManagement {
  selectedPage = 'leaveType'; // default page shown

  selectPage(page: string, event: Event) {
    event.preventDefault(); // prevent page reload on click
    this.selectedPage = page;
  }

  setTitleIfTruncated(el: HTMLElement, text: string): void {
  // Check if text is overflowing
  if (el.offsetWidth < el.scrollWidth) {
    el.setAttribute('title', text);  // Set tooltip only if truncated
  } else {
    el.removeAttribute('title');     // Remove tooltip if not truncated
  }
}
}
