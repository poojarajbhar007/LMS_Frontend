//Local backend URL for development
export const Local_DB_URL = 'http://localhost:8000/api';

//Base url for api 
export const API_BASE_URL = 'https://lms.acelucid.com/api';

//URL for user login through google auth
export const LOGIN_URL = API_BASE_URL + "/auth/redirect/google";

//URL for support form submission
export const SUPPORT_URL = API_BASE_URL + "/user-reports";

//URL for role selection
export const ROLE_SELECTION = API_BASE_URL + "/auth/select-role";

//URL for download employee data
export const DOWNLOAD_EMPLOYEE_DATA = API_BASE_URL + "/employees/template";

//URL for bulk upload
export const BULK_UPLOAD = API_BASE_URL + "/employees/bulk-create";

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

//URL to update the Leave Type
export const PUT_DELETE_LEAVE_TYPE = API_BASE_URL + "/leave-type/";

//URL for leave policy config
export const GET_LEAVE_POLICY = API_BASE_URL + "/leave-policies";

//URL for leave
export const APPLY_LEAVE = API_BASE_URL + "/leave/request";

//URl to Get Leave Config data
export const Get_Leave_Config = API_BASE_URL + "/leave-config";

//URL to Configure Working Hour
export const Working_Hours = API_BASE_URL + "/leave-config/working-hours";

//URL to Configure Working days
export const Working_Days = API_BASE_URL + "/leave-config/working-days";

//URL to configure fiscal Year cycle
export const Fiscal_Year_Cycle = API_BASE_URL + "/leave-config/year-cycle";

//URL to configure fiscal Year start Month
export const Fiscal_Year_Start_Month = API_BASE_URL + "/leave-config/fiscal-year";

export const CANCEL_APPLIED_LEAVE = API_BASE_URL + "/leave/cancel"

export const LEAVE_HISTORY = API_BASE_URL + "/leave/requests"

//URL to get Assigning managers
export const ASSIGN_MANAGER = API_BASE_URL + "/assigning-managers";

//URL to Update Leave Policies
export const PUT_LEAVE_POLICY = API_BASE_URL + "/leave-policie/"; 

export const MANAGER_TEAM_LEAVES = API_BASE_URL + "/manager/leaves" 

export const MANAGER_LEAVE_STATUS_ACTION = API_BASE_URL + "/manager/leave-status";

//URL for designations
export const DESIGNATIONS_API = API_BASE_URL + "/designations";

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
