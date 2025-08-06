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

//URL for financials
export const FINANCIALS_API = API_BASE_URL + "/financials";

//url for  employe leave
export const GET_EMPLOYEE_LEAVE = API_BASE_URL + "/leave/balance";

//URL for admin management
export const Get_USERS_BY_ROLE = API_BASE_URL + "/super-admin/employees?role=";

/*
//URL for employees
export const EMPLOYEES_API = LOCAL_BACKEND_URL + "/employees";

//URL for get employee by employee id
export const GET_EMPLOYEE = LOCAL_BACKEND_URL + "/employees/getEmployeeByEmployeeId";

//URL for financials
export const FINANCIALS_API = LOCAL_BACKEND_URL + "/financials";*/