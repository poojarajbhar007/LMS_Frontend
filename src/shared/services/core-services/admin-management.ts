import { Injectable } from '@angular/core';
import { SUPPORT_URL } from '../../constants/urls';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import {supportRequest } from '../../models/requestModels/supportRequest'; 
import { UserResponse } from '../../models/responseModels/UserResponse';
import {Get_USERS_BY_ROLE} from '../../constants/urls';

@Injectable({
  providedIn: 'root'
})

export class AdminManagement {
    constructor(private http : HttpClient) { }
    
    getUserByRole(role: string): Observable<UserResponse> {
        const url = `${Get_USERS_BY_ROLE}${role}`;
        return this.http.get<UserResponse>(url).pipe(
          apiResponseHandler<UserResponse>()
        );
      }
}
