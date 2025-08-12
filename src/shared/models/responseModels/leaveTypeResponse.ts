//leaveTypeResponse
export interface LeaveTypeResponse {
  message: string;
  data: LeaveType[];
}

// Interface for LeaveType
export interface LeaveType {
  id: number;
  name: string;
  description: string;
  is_paid: boolean;
  entitlement_amount: number;
  entitlement_unit: string;
  entitlement_frequency: string;
  code: string;
  carry_forward: boolean;
  notice_period_days: number;
  applicable_to: string;
  is_active: boolean;
  created_at: string;  // ISO date string
  updated_at: string;  // ISO date string
  deleted_at: string | null;
  accrual_amount: number | null;
  accrual_period: string | null;
  min_service_months: number | null;
  gender_eligibility: string;
  carry_forward_limit: number | null;
  encashment_allowed: boolean;
  encashment_leave_days: number | null;
}