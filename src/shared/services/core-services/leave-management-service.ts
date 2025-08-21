import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import { GET_LEAVE_TYPES, GET_LEAVE_POLICY, Get_Leave_Config, Fiscal_Year_Start_Month, Fiscal_Year_Cycle, Working_Days, Working_Hours , PUT_LEAVE_POLICY , PUT_DELETE_LEAVE_TYPE } from '../../constants/urls';
import { MessageResponse } from '../../models/responseModels/MessageResponse';
import { LeaveTypeResponse , LeaveType } from '../../models/responseModels/leaveTypeResponse';
import { LeavePolicyResponse } from '../../models/responseModels/leavePolicyResponse';
import { LeaveTypeRequest } from '../../models/requestModels/leaveTypeRequest ';

@Injectable({
  providedIn: 'root'
})

export class leaveManagement {
  constructor(private http: HttpClient) { }

  //method to get leave types
  getLeaveTypes(): Observable<LeaveTypeResponse> {
    return this.http.get(GET_LEAVE_TYPES).pipe(
      apiResponseHandler<LeaveTypeResponse>()
    );
  }

  saveLeaveType(leaveType: LeaveTypeRequest): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(GET_LEAVE_TYPES, leaveType).pipe(
      apiResponseHandler<MessageResponse>()
    );
  }

  getLeavePolicyConfig(): Observable<LeavePolicyResponse> {
    return this.http.get(GET_LEAVE_POLICY).pipe(
      apiResponseHandler<LeavePolicyResponse>()
    );
  }

  getLeaveConfig(): Observable<any> {
    return this.http.get(Get_Leave_Config).pipe(
      apiResponseHandler<any>()
    );
  }

  fiscalYearStart(body: any): Observable<any> {
    return this.http.put(Fiscal_Year_Start_Month, body).pipe(
      apiResponseHandler<any>()
    );
  }

  fiscalYearCycle(body: any): Observable<any> {
    return this.http.put(Fiscal_Year_Cycle, body).pipe(
      apiResponseHandler<any>()
    );
  }

  workingDays(body: any): Observable<any> {
    return this.http.put(Working_Days, body).pipe(
      apiResponseHandler<any>()
    );
  }
  workingHours(body: any): Observable<any> {
    return this.http.put(Working_Hours, body).pipe(
      apiResponseHandler<any>()
    );
  }

    updateLeavePolicy(id: number ,body : any) : Observable<any>{
    return this.http.put<any>( `${PUT_LEAVE_POLICY}${id}` , body).pipe(
      apiResponseHandler<any>()
    );
  }

  UpdateLeaveType(id : number, body : LeaveType ) : Observable<any>{
    return this.http.put<any>(`${PUT_DELETE_LEAVE_TYPE}${id}`,body).pipe(
      apiResponseHandler<any>()
    );
  }
    DeleteLeaveType(id : number) : Observable<any>{
    return this.http.delete<any>(`${PUT_DELETE_LEAVE_TYPE}${id}`).pipe(
      apiResponseHandler<any>()
    );
  }
}
