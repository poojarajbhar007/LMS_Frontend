//Local backend URL for development
export const LOCAL_BACKEND_URL = 'http://localhost:8000/api';

//Base url for api 
//export const API_BASE_URL = 'https://lms.acelucid.com/api';
export const API_BASE_URL = 'http://localhost:8000/api';

//URL for user login through google auth
export const LOGIN_URL = API_BASE_URL + "/auth/redirect/google";

//URL for support form submission
export const SUPPORT_URL = API_BASE_URL + "/user-reports";

//URL for role selection
export const ROLE_SELECTION = API_BASE_URL + "/auth/select-role";

//URL for employees
export const EMPLOYEES_API = API_BASE_URL + "/employees";

//URL for get employee by employee id
export const GET_EMPLOYEE = API_BASE_URL + "/employees/getEmployeeByEmployeeId";

//URL for updating status of employee by employee id
export const UPDATE_EMPLOYEE_STATUS = API_BASE_URL + "/employees/updateEmployeeStatus";

//URL for financials
export const FINANCIALS_API = API_BASE_URL + "/financials";

//url for  employe leave
export const GET_EMPLOYEE_LEAVE = API_BASE_URL + "/leave/balance";

//URL for admin management
// to get users by role
export const Get_USERS_BY_ROLE = API_BASE_URL + "/super-admin/employees?role=";

//URL for assigning admin roles
export const ASSIGN_ADMIN = API_BASE_URL + "/super-admin/assign-admin-roles";

//URL for removing admin role
export const REMOVE_ADMIN = API_BASE_URL + "/super-admin/remove-admin-role/";

//url for Holidays calender
export const GET_COMPANY_HOLIDAYS = API_BASE_URL + "/company-holidays"

//URL for leave management
// to get leave types
export const GET_LEAVE_TYPES = API_BASE_URL + "/leave-types";
//URL for saving leave type
export const SAVE_LEAVE_TYPE = API_BASE_URL + "/leave-types";

//URL for leave policy config
export const GET_LEAVE_POLICY_CONFIG = API_BASE_URL + "/leave-policies";

//URL for leave
export const APPLY_LEAVE = API_BASE_URL + "/leave/request"
/*
//URL for employees
export const EMPLOYEES_API = LOCAL_BACKEND_URL + "/employees";

//URL for get employee by employee id
export const GET_EMPLOYEE = LOCAL_BACKEND_URL + "/employees/getEmployeeByEmployeeId";

//URL for updating status of employee by employee id
export const UPDATE_EMPLOYEE_STATUS = LOCAL_BACKEND_URL + "/employees/updateEmployeeStatus";

//URL for financials
export const FINANCIALS_API = LOCAL_BACKEND_URL + "/financials";
*/