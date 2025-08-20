// Root response interface
export interface LeavePolicyResponse {
  message: string;
  data: LeavePolicy[];
}

// Interface for each leave policy
export interface LeavePolicy {
  id: number;
  policy_name: string;
  config: LeavePolicyConfig;
  applicable_leave_types: string[];
  enabled: boolean;
  description: string;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}
// Interface for config object inside each policy
export interface LeavePolicyConfig {
  min_notice_days: number;
}
