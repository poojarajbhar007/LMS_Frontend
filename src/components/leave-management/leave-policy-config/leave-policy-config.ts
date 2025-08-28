import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeavePolicy } from '../../../shared/models/responseModels/leavePolicyResponse';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { leaveManagement } from '../../../shared/services/core-services/leave-management-service';
import { ToastrService } from 'ngx-toastr';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LeaveType } from '../../../shared/models/responseModels/leaveTypeResponse';
import { Loader } from "../../loader/loader";

interface ApprovalLevel {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-leave-policy-config',
  imports: [CommonModule, MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule, ReactiveFormsModule, Loader],
  templateUrl: './leave-policy-config.html',
  styleUrl: './leave-policy-config.css'
})
export class LeavePolicyConfig implements OnInit {

  leavePolicies = signal<LeavePolicy[]>([]);
  leavePoliciesData = new Map<string, any>();
  activeModal: string | null = null;
  isCarryForwardAllowed = signal<boolean>(false);
  selectedLevel = new FormControl('Single-Level');
  SelectedRole = new FormControl('reporting_manager');
  level: number = 0;
  fiscalYearForm!: FormGroup;
  selectedYearCycle = '';
  LeaveConfigDetails = signal<any>([]);
  selectedWeekdays: string[] = [];
  workingHours = {
    start: '',
    end: ''
  };
  fiscalYearStartMonth: string = '';
  sandwichForm!: FormGroup;
  compOffForm!: FormGroup;
  halfDayForm!: FormGroup;
  leaveCancellationForm!: FormGroup;
  leaveApprovalForm!: FormGroup
  form!: FormGroup;
  isLoading: boolean = false;

  @Input() leaveTypes: LeaveType[] = [];
  constructor(
    private leaveManagementService: leaveManagement,
    private fetchResource: FetchResource,
    private toastr: ToastrService,
    private fb: FormBuilder
  ) {

  }

  ngOnInit(): void {
    this.getLeavePolicyConfig();
    this.getLeaveConfigDetails();

    this.sandwichForm = this.fb.group({
      enabled: [false],
      applicable_leave_types: this.fb.group(
        this.leaveTypes.reduce((acc, type) => {
          acc[type.code] = [false];
          return acc;
        }, {} as Record<string, any[]>)
      ),
      min_notice_days: [10],
    });

    this.compOffForm = this.fb.group({
      enabled: [false],
      config: this.fb.group({
        min_overtime_hours: [4],
        validity_days: [30],
        auto_generate: [false],
        approval_required: [false],
        carry_forward_allowed: [false],
        carry_forward_limit: [30]
      })
    });

    this.halfDayForm = this.fb.group({
      enabled: [false],
      applicable_leave_types: this.fb.group(
        this.leaveTypes.reduce((acc, type) => {
          acc[type.code] = [false];
          return acc;
        }, {} as Record<string, any>)
      ),
      config: this.fb.group({
        first_half_start: ['09:00'],
        first_half_end: ['13:00'],
        second_half_start: ['14:00'],
        second_half_end: ['18:00']
      })
    });

    this.leaveCancellationForm = this.fb.group({
      enabled: [false],
      applicable_leave_types: [],
      config: this.fb.group({
        can_cancel_after_approval: [false],
        minimum_cancellation_notice_days: [1],
        notify_approver_on_cancellation: [false]
      })
    })

    this.leaveApprovalForm = this.fb.group({
      selectedLevel: ['Single-Level', Validators.required],
      approvalLevels: this.fb.array([
        this.createApprovalLevel(1)
      ])
    });
    this.leaveApprovalForm.get('selectedLevel')?.valueChanges.subscribe(value => {
      const approvalLevels = this.leaveApprovalForm.get('approvalLevels') as FormArray;

      if (value === 'Single-Level' && approvalLevels.length > 1) {
        this.toastr.warning(
          'Only one approval level is allowed in Single-Level workflow. Please remove other levels first.',
          'Warning',
          {
            timeOut: 3000,
            positionClass: 'toast-top-right',
            progressBar: true,
            closeButton: true
          }
        );

        this.leaveApprovalForm.get('selectedLevel')?.setValue('Multi-Level', { emitEvent: false });
      }
    });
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

  get splitIndex(): number {
    return Math.ceil(this.leaveTypes.length / 2);
  }

  createApprovalLevel(index: number): FormGroup {
    return this.fb.group({
      levelName: [`Level ${index}`, Validators.required],
      approverRole: ['reporting_manager', Validators.required],
      escalationTime: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      mandatoryApproval: [false]
    });
  }

  get approvalLevels(): FormArray {
    return this.leaveApprovalForm.get('approvalLevels') as FormArray;
  }

  addApprovalLevel() {
    const newIndex = this.approvalLevels.length + 1;
    this.approvalLevels.push(this.createApprovalLevel(newIndex));
  }

  removeApprovalLevel(index: number) {
    if (this.approvalLevels.length > 1) {
      this.approvalLevels.removeAt(index);
    }
  }

  setSingleLevel() {
    while (this.approvalLevels.length > 1) {
      this.approvalLevels.removeAt(this.approvalLevels.length - 1);
    }
  }

  setMultiLevel() {
    if (this.approvalLevels.length === 0) {
      this.addApprovalLevel();
    }
  }

  async getLeaveConfigDetails() {
    try {
      const result = await this.leaveManagementService.getLeaveConfig().toPromise();
      if (result !== null && result !== undefined) {
        this.LeaveConfigDetails.set(result.data);
      } else {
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
      this.toastr.error('Failed to load leave config', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
    }
  }

  async getLeavePolicyConfig() {
    this.isLoading = true;
    try {
      const result = await this.leaveManagementService.getLeavePolicyConfig().toPromise();
      if (result !== null && result !== undefined) {
        this.leavePolicies.set(result.data);
        result.data.forEach((policy: any) => {
          this.leavePoliciesData.set(policy.policy_name, policy);
        });
        this.isLoading = false;
        this.populateAllPolicyForms();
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
        const workingDays = config?.working_days;
        this.selectedWeekdays = Array.isArray(workingDays) ? [...workingDays] : [];
        this.activeModal = 'workingDays';
        break;

      case 'Set Working Hours':
        this.workingHours = {
          start: this.convertTo24HourFormat(config?.working_hours?.start_time),
          end: this.convertTo24HourFormat(config?.working_hours?.end_time),
        };
        this.activeModal = 'workingHours';
        break;

      default:
        this.toastr.warning('No modal defined for this policy.', 'Warning', {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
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

  populateAllPolicyForms() {
    this.populateSandwichForm();
    this.populateCompOffForm();
    this.populateHalfDayForm();
    this.populateLeaveCancellationForm();
    this.populateLeaveApprovalForm();
  }

  populateSandwichForm() {
    const data = this.leavePoliciesData.get('Sandwich Leave Rule'); // Adjust policy name
    if (data) {
      this.sandwichForm.patchValue({
        enabled: data.enabled,
        min_notice_days: data.config.min_notice_days
      });

      const leaveTypeGroup = this.sandwichForm.get('applicable_leave_types') as FormGroup;
      if (data.applicable_leave_types && leaveTypeGroup) {
        Object.keys(leaveTypeGroup.controls).forEach(key => {
          leaveTypeGroup.get(key)?.setValue(data.applicable_leave_types.includes(key));
        });
      }
    }
  }

  populateCompOffForm() {
    const data = this.leavePoliciesData.get('Compensatory Off (Comp-Off)'); // Adjust as needed
    if (data) {
      this.compOffForm.patchValue({
        enabled: data.enabled,
        config: data.config
      });
    }
    this.isCarryForwardAllowed.set(data.config.carry_forward_allowed);
  }

  populateHalfDayForm() {
    const data = this.leavePoliciesData.get('Halfday policy'); // Adjust as needed
    if (data) {
      this.halfDayForm.patchValue({
        enabled: data.enabled,
        config: data.config
      });

      const leaveTypeGroup = this.halfDayForm.get('applicable_leave_types') as FormGroup;
      if (data.applicable_leave_types && leaveTypeGroup) {
        Object.keys(leaveTypeGroup.controls).forEach(key => {
          leaveTypeGroup.get(key)?.setValue(data.applicable_leave_types.includes(key));
        });
      }
    }
  }

  populateLeaveCancellationForm() {
    const data = this.leavePoliciesData.get('Leave Cancellation Policy');
    if (data) {
      this.leaveCancellationForm.patchValue({
        enabled: data.enabled,
        applicable_leave_types: data.applicable_leave_types,
        config: data.config
      });
    }
  }

  populateLeaveApprovalForm(): void {
    const data = this.leavePoliciesData.get('Leave Approval Workflow');

    if (!data) {
      return;
    }
    this.leaveApprovalForm.get('selectedLevel')?.setValue(data.config?.workflow_type || 'Single-Level');

    const approvalLevelsFormArray = this.leaveApprovalForm.get('approvalLevels') as FormArray;
    if (!approvalLevelsFormArray) {
      return;
    }
    approvalLevelsFormArray.clear();

    if (Array.isArray(data.config?.approval_levels) && data.config.approval_levels.length > 0) {
      data.config.approval_levels.forEach((level: any, index: number) => {
        const levelGroup = this.fb.group({
          levelName: [level.levelName || `Level ${index + 1}`, Validators.required],
          approverRole: [level.approverRole || 'reporting_manager', Validators.required],
          escalationTime: [
            level.escalationTime !== undefined ? level.escalationTime : '',
            [Validators.required, Validators.pattern(/^\d+$/)]
          ],
          mandatoryApproval: [!!level.mandatoryApproval]
        });

        approvalLevelsFormArray.push(levelGroup);
      });
    } else {
      approvalLevelsFormArray.push(this.createApprovalLevel(1));
    }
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
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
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
      this.toastr.error('Failed', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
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
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
        this.activeModal = null;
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
      this.toastr.error('Failed', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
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
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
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
      this.toastr.error('Failed', 'Error', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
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
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeaveConfigDetails();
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
      this.toastr.error(
        'Failed',
        "Error",
        {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        }
      );
    }
  }

  async saveSandwichLeavePolicy() {
    const formValue = this.sandwichForm.value;

    // Extract the selected applicable leave types from the form
    const applicableLeaveTypes = Object.keys(formValue.applicable_leave_types)
      .filter(key => formValue.applicable_leave_types[key]);

    // Find the Sandwich Leave Rule policy in leavePolicies signal
    const sandwichPolicy = this.leavePolicies().find(
      policy => policy.policy_name === 'Sandwich Leave Rule'
    );

    if (!sandwichPolicy) {
      console.error('Sandwich Leave Rule policy not found');
      return;
    }
    const payload = {
      policy_name: sandwichPolicy.policy_name,
      description: sandwichPolicy.description,
      config: {
        min_notice_days: formValue.min_notice_days
      },
      applicable_leave_types: applicableLeaveTypes,
      enabled: formValue.enabled,
    };
    this.closeModal();
    await this.handleUpdateLeavePolicy(sandwichPolicy.id, payload);
  }

  async saveCompOffPolicy() {
    if (this.compOffForm.invalid) {
      this.toastr.warning('Please fill in all required fields.', 'Invalid Form', {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
      return;
    }

    const formValue = this.compOffForm.value;
    const CompOff = this.leavePolicies().find(
      policy => policy.policy_name === 'Compensatory Off (Comp-Off)'
    );
    if (!CompOff) {
      return;
    }

    const payload = {
      policy_name: CompOff.policy_name,
      description: CompOff.description,
      enabled: formValue.enabled,
      applicable_leave_types: null,
      config: {
        min_overtime_hours: formValue.config.min_overtime_hours,
        validity_days: formValue.config.validity_days,
        auto_generate: formValue.config.auto_generate,
        approval_required: formValue.config.approval_required,
        carry_forward_allowed: formValue.config.carry_forward_allowed,
        carry_forward_limit: formValue.config.carry_forward_allowed
          ? formValue.config.carry_forward_limit
          : null
      }
    };
    this.closeModal();
    await this.handleUpdateLeavePolicy(CompOff.id, payload);
  }

  async saveHalfDayPolicy() {
    const formValue = this.halfDayForm.value;

    const Halfday = this.leavePolicies().find(
      policy => policy.policy_name === 'Halfday policy'
    );

    if (!Halfday) {
      return;
    }

    const applicableLeaveTypes = Object.entries(formValue.applicable_leave_types)
      .filter(([_, checked]) => checked)
      .map(([type]) => type);

    const payload = {
      policy_name: Halfday.policy_name,
      description: Halfday.description,
      enabled: formValue.enabled,
      applicable_leave_types: applicableLeaveTypes,
      config: {
        first_half_start: formValue.config.first_half_start,
        first_half_end: formValue.config.first_half_end,
        second_half_start: formValue.config.second_half_start,
        second_half_end: formValue.config.second_half_end
      }
    };
    this.closeModal();
    await this.handleUpdateLeavePolicy(Halfday.id, payload);
  }

  async saveLeaveApprovalPolicy() {
    const formValue = this.leaveApprovalForm.value;

    const LeaveApproval = this.leavePolicies().find(
      policy => policy.policy_name === 'Leave Approval Workflow'
    );

    if (!LeaveApproval) {
      return;
    }

    const payload = {
      policy_name: LeaveApproval.policy_name,
      description: LeaveApproval.description,
      enabled: true,
      applicable_leave_types: ["CL"],
      config: {
        workflow_type: formValue.selectedLevel,
        approval_levels: formValue.approvalLevels
      }
    };
    this.closeModal();
    await this.handleUpdateLeavePolicy(LeaveApproval.id, payload);
  }

  async saveCancellationPolicy() {
    const formValue = this.leaveCancellationForm.value;

    const CancellationPolicy = this.leavePolicies().find(
      policy => policy.policy_name === 'Leave Cancellation Policy'
    );

    if (!CancellationPolicy) {
      return;
    }
    const payload = {
      policy_name: CancellationPolicy.policy_name,
      description: CancellationPolicy.description,
      enabled: formValue.enabled,
      applicable_leave_types: ["CL"],
      config: {
        can_cancel_after_approval: formValue.config.can_cancel_after_approval,
        minimum_cancellation_notice_days: formValue.config.minimum_cancellation_notice_days,
        notify_approver_on_cancellation: formValue.config.notify_approver_on_cancellation
      }
    };
    this.closeModal();
    await this.handleUpdateLeavePolicy(CancellationPolicy.id, payload);
  }

  private async handleUpdateLeavePolicy(policyId: number, payload: any): Promise<void> {
    try {
      const result = await this.leaveManagementService.updateLeavePolicy(policyId, payload).toPromise();

      if (result !== null && result !== undefined) {
        this.toastr.success("Updated Successfully", 'Success', {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.getLeavePolicyConfig(); // Refresh config
      } else {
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
      this.toastr.error('Failed', "Error", {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        progressBar: true,
        closeButton: true
      });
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
