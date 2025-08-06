export interface UserResponse {
  id: number | null;
  name: string;
  email: string;
  department: string ;
  role: string;
   isAdmin: boolean | null; 
};
