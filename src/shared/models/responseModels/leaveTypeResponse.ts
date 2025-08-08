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
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}