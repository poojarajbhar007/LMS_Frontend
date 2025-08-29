import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LeaveTypes } from "./leave-types/leave-types";
import { LeavePolicyConfig } from "./leave-policy-config/leave-policy-config";
import { LeaveType } from '../../shared/models/responseModels/leaveTypeResponse';
import { leaveManagement } from '../../shared/services/core-services/leave-management-service';
import { FetchResource } from '../../shared/services/generic/fetch-resource';
import { ToastrService } from 'ngx-toastr';
import { Loader } from "../loader/loader";


@Component({
  selector: 'app-leave-management',
  imports: [RouterModule, LeaveTypes, CommonModule, LeavePolicyConfig, Loader],
  templateUrl: './leave-management.html',
  styleUrl: './leave-management.css'
})
export class LeaveManagement implements OnInit {
  selectedPage = 'leaveType'; // default page shown
  leaveTypes = signal<LeaveType[]>([]);
  isLoading : boolean = false;

  constructor(
    private leaveManagementService: leaveManagement,
    private fetchResource: FetchResource,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.getAllLeaveTypes();
  }

  handleRefresh(): void {
    this.getAllLeaveTypes();
  }

  async getAllLeaveTypes() {
this.isLoading = true;
    try {
      const result = await this.leaveManagementService.getLeaveTypes().toPromise();
      if (result !== null && result !== undefined) {
        this.leaveTypes.set(Array.isArray(result.data) ? result.data : []);
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error', {
            timeOut: 3000,
            positionClass: 'toast-top-right',
            progressBar: true,
            closeButton: true
          });
        }
      }
    } catch (error) {
      this.toastr.error('Failed to load leave types', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
    }
    this.isLoading = false;
  }

  get leaveTypesValue() {
    return this.leaveTypes();
  }

  selectPage(page: string, event: Event) {
    this.isLoading = true;
    event.preventDefault(); // prevent page reload on click
    this.selectedPage = page;
    this.isLoading = false;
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


