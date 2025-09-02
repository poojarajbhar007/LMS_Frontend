export interface Employee {
  id: number;
  name: string;
  email: string;
  google_id: string | null;
  email_verified_at: string | null;
  employee_id: string;
  status: string;
  designation_id: number;
  department: string;
  type: string;
  joining_date: string | null;
  phone_number: string | null;
  dob: string | null;
  gender: string | null;
  bloodgroup: string | null;
  address: string | null;
  work_location: string | null;
  created_at: string;
  updated_at: string;
  assigning_manager?:string;
  profile_picture?:string;
}
