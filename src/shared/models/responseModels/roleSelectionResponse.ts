export interface roleSelectionResponse {
  token: string;
  role: string;
  user: {
    id: number;
    name: string;
    email: string;
    google_id: string | null;
    email_verified_at: string | null;
    employee_id: string;
    status: string;
    designation: string;
    department: string;
    type: string;
    joining_date: string;
    phone_number: string;
    dob: string;
    gender: string;
    bloodgroup: string;
    address: string;
    work_location: string;
    created_at: string;
    updated_at: string;
    roles: {
      id: number;
      name: string;
      created_at: string;
      updated_at: string;
      pivot: {
        user_id: number;
        role_id: number;
      };
    }[];
  };
  status: string;
} 