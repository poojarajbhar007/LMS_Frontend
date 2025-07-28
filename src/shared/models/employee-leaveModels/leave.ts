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
