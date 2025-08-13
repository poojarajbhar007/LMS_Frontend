// leave.model.ts
export interface Leave {
  type: string;
  session: string;
  appliedOn: string;
  duration: string;
  pendingWith: string;
  status: string;
  reason: string;
}

export interface LeaveStat {
  leave_type_name: string;
  leave_type_code: string;
  remaining:string;
  leave_type_id:number;
  used: string;
  total_allocated: string;
}


export interface Holiday {
  id: number;
  name: string;
  date: string; // Use `Date` if you plan to parse it into Date object
  holiday_type: string; // You can also use a union type like: 'national_days' | 'festival'
  created_at: string;
  updated_at: string;
}


export interface ApplyLeaveResponse {
  success: boolean;
  message: string;
  data?: {
    days_requested?: string;
    remaining_balance?: number;
    leave_request?: any; // you can type this more strictly if needed
  };
}