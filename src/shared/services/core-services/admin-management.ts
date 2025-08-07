import { Injectable } from '@angular/core';
import { SUPPORT_URL } from '../../constants/urls';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import { UserResponse } from '../../models/responseModels/UserResponse';
import { Get_USERS_BY_ROLE, ASSIGN_ADMIN , REMOVE_ADMIN } from '../../constants/urls';
import { MessageResponse } from '../../models/responseModels/MessageResponse';

@Injectable({
  providedIn: 'root'
})

export class AdminManagement {
  constructor(private http: HttpClient) { }

  // Method to get users by role
  getUserByRole(role: string): Observable<UserResponse> {
    const url = `${Get_USERS_BY_ROLE}${role}`;
    return this.http.get<UserResponse>(url).pipe(
      apiResponseHandler<UserResponse>()
    );
  }

  // Method to assign admin roles to users
  assignAdminRoles(userIds: number[]): Observable<MessageResponse> {
    const url = ASSIGN_ADMIN;
    const payload = { user_ids: userIds };
    return this.http.post<MessageResponse>(url, payload).pipe(
      apiResponseHandler<MessageResponse>()
    );
  }

  // Method to remove admin role from a user
  removeAdminRole(userId: number): Observable<MessageResponse> {
    const url = `${REMOVE_ADMIN}${userId}`;
    return this.http.post<MessageResponse>(url,null).pipe(
      apiResponseHandler<MessageResponse>()
    );
  }
}
