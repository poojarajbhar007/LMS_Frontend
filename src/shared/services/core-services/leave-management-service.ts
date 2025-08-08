import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import {GET_LEAVE_TYPES , GET_LEAVE_POLICY_CONFIG } from '../../constants/urls';
import { MessageResponse } from '../../models/responseModels/MessageResponse';
import { LeaveTypeResponse } from '../../models/responseModels/leaveTypeResponse';
import { LeavePolicyResponse } from '../../models/responseModels/leavePolicyResponse';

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

  getLeavePolicyConfig(): Observable<LeavePolicyResponse> {
    return this.http.get(GET_LEAVE_POLICY_CONFIG).pipe(
      apiResponseHandler<LeavePolicyResponse>()
    );
  }
  
}
