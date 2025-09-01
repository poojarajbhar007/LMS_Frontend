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


export interface LeaveUser {
  id: number;
  name: string;
}

export interface LeaveType {
  id: number;
  name?: string;
  code?: string;
}
export interface LeaveHistory {
  id: number;
  user_id: number;
  leave_type_id: number;
  start_date: string; 
  end_date: string;
  status: string;
  reason: string;
  created_at: string;
  updated_at: string;
  days_requested: string;
  session_1: string | null;
  session_2: string | null;
  cc: string | null; 
  document: string | null;
  assigning_manager: string | null;
  manager_comment?:string | null;
  leave_type?: LeaveType | null;   // <-- make this nullable
  user?: LeaveUser;        // optional because not always present

}

export interface LeaveHistoryApiResponse {
  success: boolean;
  data: LeaveHistory[];
}