import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeavePolicy } from '../../../shared/models/responseModels/leavePolicyResponse';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { leaveManagement } from '../../../shared/services/core-services/leave-management-service';
import { ToastrService } from 'ngx-toastr';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

interface ApprovalLevel {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-leave-policy-config',
  imports: [CommonModule, MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule, ReactiveFormsModule],
  templateUrl: './leave-policy-config.html',
  styleUrl: './leave-policy-config.css'
})
export class LeavePolicyConfig implements OnInit {

  leavePolicies = signal<LeavePolicy[]>([]);
  activeModal: string | null = null;
  isCarryForwardAllowed = signal<boolean>(false);
  selectedLevel = new FormControl('Single-Level');
  SelectedRole = new FormControl('reporting_manager');
  level: number = 0;
  approvalLevels: number[] = [1];
  fiscalYearForm!: FormGroup;
  selectedYearCycle = '';
  LeaveConfigDetails = signal<any>([]);
  selectedWeekdays: string[] = [];
  workingHours = {
    start: '',
    end: ''
  };
  fiscalYearStartMonth: string = '';

  constructor(
    private leaveManagementService: leaveManagement,
    private fetchResource: FetchResource,
    private toastr: ToastrService
  ) {

  }

  ngOnInit(): void {
    this.getLeavePolicyConfig();
    this.getLeaveConfigDetails();
  }

  months = [
    { value: 'January', label: 'January' },
    { value: 'February', label: 'February' },
    { value: 'March', label: 'March' },
    { value: 'April', label: 'April' },
    { value: 'May', label: 'May' },
    { value: 'June', label: 'June' },
    { value: 'July', label: 'July' },
    { value: 'August', label: 'August' },
    { value: 'September', label: 'September' },
    { value: 'October', label: 'October' },
    { value: 'November', label: 'November' },
    { value: 'December', label: 'December' },
  ];

  yearCycleOptions = [
    { id: 'fiscal', label: 'Fiscal Year', value: 'fiscal' },
    { id: 'calendar', label: 'Calendar Year', value: 'calendar' }
  ];

  Roles = [
    { value: 'reporting_manager', viewValue: 'Reporting Manager' },
    { value: 'department_head', viewValue: 'Department Head' },
    { value: 'hr_manager', viewValue: 'HR Manager' },
    { value: 'project_manager', viewValue: 'Project Manager' },
  ];

  levels = [
    { value: 'Single-Level', viewValue: 'Single-Level' },
    { value: 'Multi-Level', viewValue: 'Multi-Level' },
  ];

  weekDays = [
    { label: 'Monday', value: 'Monday' },
    { label: 'Tuesday', value: 'Tuesday' },
    { label: 'Wednesday', value: 'Wednesday' },
    { label: 'Thursday', value: 'Thursday' },
    { label: 'Friday', value: 'Friday' },
    { label: 'Saturday', value: 'Saturday' },
    { label: 'Sunday', value: 'Sunday' }
  ];

  addApprovalLevel() {
    this.approvalLevels.push(this.approvalLevels.length + 1);
    this.updateLevelCount();
  }

  removeApprovalLevel(index: number) {
    this.approvalLevels.splice(index, 1);
    this.updateLevelCount();
  }

  updateLevelCount() {
    this.level = this.approvalLevels.length;
  }

  async getLeaveConfigDetails() {
    try {
      const result = await this.leaveManagementService.getLeaveConfig().toPromise();
      if (result !== null && result !== undefined) {
        this.LeaveConfigDetails.set(result.data);
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed to load leave config', 'Error');
    }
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

  mangePolicy(policyName: string) {

    const config = this.LeaveConfigDetails();
    switch (policyName) {


      case 'Sandwich Leave Rule':
        this.activeModal = 'sandwich';
        break;

      case 'Halfday policy':
        this.activeModal = 'halfday';
        break;

      case 'Compensatory Off (Comp-Off)':
        this.activeModal = 'compOff';
        break;

      case 'Leave Approval Workflow':
        this.activeModal = 'leaveApproval';
        break;

      case 'Leave Cancellation Policy':
        this.activeModal = 'leaveCancellation';
        break;

      case 'Fiscal Year Start':
        const startMonth = config?.fiscal_year_start_month;
        if (startMonth) {
          this.fiscalYearStartMonth = startMonth;
        }
        this.activeModal = 'fiscalYearStart';
        break;

      case 'Leave Year Cycle':
        const cycle = config?.leave_year_cycle;
        this.selectedYearCycle = cycle;
        this.activeModal = 'leaveYearCycle';
        break;

      case 'Define Working Days':
        const workingDays = config?.Working_Days;
        this.selectedWeekdays = Array.isArray(workingDays) ? [...workingDays] : [];
        this.activeModal = 'workingDays';
        break;

      case 'Set Working Hours':
        this.workingHours = {
          start: this.convertTo24HourFormat(config?.Working_Hours?.start_time),
          end: this.convertTo24HourFormat(config?.Working_Hours?.end_time),
        };
        this.activeModal = 'workingHours';
        break;

      default:
        this.toastr.warning('No modal defined for this policy.', 'Warning');
        break;
    }
  }
  closeModal(): void {
    this.activeModal = null;
  }

  onToggleCarryForward(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.isCarryForwardAllowed.set(input.checked);
  }

  async fiscalYearStartSubmit() {
    this.closeModal();
    try {
      const payload = {
        fiscal_year_start_month: this.fiscalYearStartMonth
      };
      const result = await this.leaveManagementService.fiscalYearStart(payload).toPromise();
      if (result !== null && result !== undefined) {
        this.toastr.success(result.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed', 'Error');
    }
  }

  async fiscalYearCycle() {
    this.closeModal();
    try {
      const payload = {
        leave_year_cycle: this.selectedYearCycle
      };
      const result = await this.leaveManagementService.fiscalYearCycle(payload).toPromise();
      if (result !== null && result !== undefined) {
        this.toastr.success(result.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
        this.activeModal = null;
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed', 'Error');
    }
  }

  async workingDays() {
    this.closeModal();
    try {
      const payload = {
        working_days: this.selectedWeekdays
      };
      const result = await this.leaveManagementService.workingDays(payload).toPromise();
      if (result !== null && result !== undefined) {
        this.toastr.success(result.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed', 'Error');
    }
  }

  async WorkingHours() {
    this.closeModal();
    try {
      const payload = {
        start_time: this.workingHours.start,
        end_time: this.workingHours.end
      };
      const result = await this.leaveManagementService.workingHours(payload).toPromise();
      if (result !== null && result !== undefined) {
        this.toastr.success(result.message, 'Success', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
      }
      else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Failed', 'Error');
    }
  }

  onWeekdayToggle(day: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked) {
      if (!this.selectedWeekdays.includes(day)) {
        this.selectedWeekdays.push(day);
      }
    } else {
      this.selectedWeekdays = this.selectedWeekdays.filter(d => d !== day);
    }
  }

  convertTo24HourFormat(time: string): string {
    if (!time) return '';

    // If the input is NOT 12-hour (no AM/PM), return it as-is
    if (!/am|pm/i.test(time)) {
      return time;
    }

    const [timePart, modifier] = time.split(' ');
    if (!modifier) return time; // fallback if format is wrong

    let [hours, minutes] = timePart.split(':');
    let hrs = parseInt(hours, 10);

    if (modifier.toLowerCase() === 'pm' && hrs !== 12) {
      hrs += 12;
    }
    if (modifier.toLowerCase() === 'am' && hrs === 12) {
      hrs = 0;
    }

    return `${hrs.toString().padStart(2, '0')}:${minutes}`;
  }


}
