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


  constructor(
    private leaveManagementService: leaveManagement,
    private fetchResource: FetchResource,
    private toastr: ToastrService,
    private fb: FormBuilder
  ) { 
     this.fiscalYearForm = this.fb.group({
      month: ['']  // default empty; set default if you want
    });
  }

  ngOnInit(): void {
    this.getLeavePolicyConfig();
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
  { id: 'option1', label: 'Calendar year (January - December)', value: 'option1' },
  { id: 'option2', label: "Fiscal year (based on your organization's financial year)", value: 'option2' },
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

    switch (policyName) {
      case 'Sandwich Leave Rule':
        this.activeModal = 'sandwich';
        break;

      case 'Half-Day Leave':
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
        this.activeModal = 'fiscalYearStart'
        break;

      case 'Leave Year Cycle':
        this.activeModal = 'leaveYearCycle'
        break;

      case 'Other Policy':
        this.activeModal = 'other';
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

  fiscalYearStartSubmit(){
    this.toastr.info('Year saved');
  }
}
