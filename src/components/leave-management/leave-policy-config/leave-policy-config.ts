import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeavePolicy } from '../../../shared/models/responseModels/leavePolicyResponse';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { leaveManagement } from '../../../shared/services/core-services/leave-management-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-leave-policy-config',
  imports: [CommonModule],
  templateUrl: './leave-policy-config.html',
  styleUrl: './leave-policy-config.css'
})
export class LeavePolicyConfig implements OnInit {

  leavePolicies = signal<LeavePolicy[]>([]);

  constructor(
    private leaveManagementService: leaveManagement,
    private fetchResource: FetchResource,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.getLeavePolicyConfig();
  }

  async getLeavePolicyConfig() {
      try {
      const result = await this.leaveManagementService.getLeavePolicyConfig().toPromise();
      if (result !== null && result !== undefined) {
        this.leavePolicies.set(result.data);
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed to load leave types', 'Error');
    } 
  }

}
