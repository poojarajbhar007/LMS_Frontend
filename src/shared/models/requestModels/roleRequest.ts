import { Role } from "../../constants/role";

export interface roleRequest {
  session_token: string;
  role: Role;
}
