export interface LeaveTypeRequest {
  // Basic Info
  name: string;
  description?: string;
  is_paid: boolean;
  entitlement_amount: number;
  entitlement_unit: 'days' | 'weeks';
  entitlement_frequency: 'monthly' | 'annual' | 'bi-annual' | 'one-time';
  code: string;
  carry_forward: boolean;
  notice_period_days: number;
  is_active: boolean;

  // Accrual & Eligibility
  accrual_amount?: number;              // Optional: only if accrual is enabled
  accrual_period?: number;             // E.g. "per month", required if accrual > 0
  min_service_months?: number;         // Minimum months before eligible
  gender_eligibility: 'all' | 'male' | 'female';
  applicable_to: 'full_time' | 'part_time' | 'contractor';

  // Carry Forward & Encashment
  carry_forward_limit?: number;        // Required if carry_forward = true
  encashment_allowed: boolean;
  encashment_leave_days?: number;      // Optional, required if encashment_allowed = true
}
