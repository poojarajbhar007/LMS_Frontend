export interface UserResponse {
  id: number;
  name: string;
  email: string;
  department: string ;
  role: string;
   isAdmin: boolean | null; 
};
