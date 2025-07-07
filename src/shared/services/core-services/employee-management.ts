import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GET_ALL_EMPLOYEES } from '../../constants/urls';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import { Employee } from '../../models/responseModels/Employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeManagement {

  constructor(private http: HttpClient) { }

  getAllEmployees(): Observable<Employee[]> {
    const url = GET_ALL_EMPLOYEES;
    return this.http.get<Employee[]>(url).pipe(
      apiResponseHandler<Employee[]>()
    );
  }
}
