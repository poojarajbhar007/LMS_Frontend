export interface LeaveTypeRequest {
  // Basic Info
  name: string;
  description?: string;
  is_paid: boolean;
  entitlement_amount: number;
  entitlement_unit: string; // E.g. "days", "hours"
  entitlement_frequency: string; // E.g. "annual", "monthly"
  code: string;
  carry_forward: boolean;
  notice_period_days: number;
  is_active: boolean;

  // Accrual & Eligibility
  accrual_amount?: number;              // Optional: only if accrual is enabled
  accrual_period?: number;             // E.g. "per month", required if accrual > 0
  min_service_months?: number;         // Minimum months before eligible
  gender_eligibility: string; // E.g. "all';
  applicable_to: string[]; // E.g. ['all', 'employees', 'contractors']

  // Carry Forward & Encashment
  carry_forward_limit?: number;        // Required if carry_forward = true
  encashment_allowed: boolean;
  encashment_leave_days?: number;      // Optional, required if encashment_allowed = true
}
