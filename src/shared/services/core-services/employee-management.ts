import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EMPLOYEES_API, FINANCIALS_API, GET_EMPLOYEE, UPDATE_EMPLOYEE_STATUS, BULK_UPLOAD, ASSIGN_MANAGER, DESIGNATIONS_API} from '../../constants/urls';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import { Employee } from '../../models/responseModels/Employee';
import { DesignationResponse } from '../../models/responseModels/designationResponse';

@Injectable({
  providedIn: 'root'
})
export class EmployeeManagement {

  constructor(private http: HttpClient) { }

  getAllEmployees(): Observable<Employee[]> {
    const url = EMPLOYEES_API;
    return this.http.get<Employee[]>(url).pipe(
      apiResponseHandler<Employee[]>()
    );
  }

  getEmployeeById(employee_id: string | number): Observable<Employee> {
    const url = `${GET_EMPLOYEE}/${employee_id}`;
    return this.http.get<Employee>(url).pipe(
      apiResponseHandler<Employee>()
    );
  }

  updateEmployeePersonalDetails(employee_id: string | number, data: any): Observable<Employee> {
    const url = `${EMPLOYEES_API}/${employee_id}`;
    return this.http.put<Employee>(url, data).pipe(
      apiResponseHandler<Employee>()
    );
  }

  updateEmployeeStatus(employee_id: string | number, status: number): Observable<Employee> {
    const url = `${UPDATE_EMPLOYEE_STATUS}/${employee_id}/status/${status}`;
    return this.http.put<Employee>(url, {}).pipe(
      apiResponseHandler<Employee>()
    );
  }

  addEmployee(data: any): Observable<Employee> {
    const url = EMPLOYEES_API;
    return this.http.post<Employee>(url, data).pipe(
      apiResponseHandler<Employee>()
    );
  }
  
  deleteEmployee(employee_id: string | number): Observable<Employee> {
    const url = `${EMPLOYEES_API}/${employee_id}`;
    return this.http.delete<Employee>(url).pipe(
      apiResponseHandler<Employee>()
    );
  }

  getFinancials(employee_id: string | number): Observable<any> {
    const url = FINANCIALS_API;
    return this.http.get<any>(url,{params:{user_id:employee_id}}).pipe(
      apiResponseHandler<any>()
    );
  }

  addFinancials(data: any): Observable<any> {
    const url = FINANCIALS_API;
    return this.http.post<any>(url, data).pipe(
      apiResponseHandler<any>()
    );
  }

  updateFinancials(data: any): Observable<any> {
    const url = FINANCIALS_API;
    return this.http.put<any>(url, data).pipe(
      apiResponseHandler<any>()
    );
  }

  getFinancialsById(user_id: string | number): Observable<any> {
    const url = FINANCIALS_API;
    return this.http.get<any>(url,{params:{user_id:user_id}}).pipe(
      apiResponseHandler<any>()
    );
  }

  getAssigningManagers(): Observable<any>{
    return this.http.get<any>(ASSIGN_MANAGER).pipe(
      apiResponseHandler<any>()
    );
  }


  bulkUploadEmployees(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.http.post<any>(BULK_UPLOAD, formData).pipe(
      apiResponseHandler<any>()
    );
  }

  getdesignations(): Observable<any> {
    return this.http.get<any>(DESIGNATIONS_API).pipe(
      apiResponseHandler<any>()
    );
  }
}
