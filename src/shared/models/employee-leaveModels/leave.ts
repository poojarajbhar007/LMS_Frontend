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
