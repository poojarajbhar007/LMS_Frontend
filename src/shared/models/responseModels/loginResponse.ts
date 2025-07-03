export interface loginResponse {
  available_roles: {
    id: number;
    name: string;
    display_name : string;
  }[];
  session_token: string;
  message: string;
  status: string;
}