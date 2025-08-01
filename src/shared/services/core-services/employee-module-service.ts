import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EMPLOYEES_API, GET_EMPLOYEE_LEAVE } from '../../constants/urls';
import { BehaviorSubject, Observable } from 'rxjs';
import { LeaveStat } from '../../models/employee-leaveModels/leave';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class EmployeeModuleService {

   private leaveSubject = new BehaviorSubject<LeaveStat[]>([]);
  leave$ = this.leaveSubject.asObservable();

  constructor(private http:HttpClient ,private cookieService:CookieService ) {

   }



   getEmployeeLeave(headers:HttpHeaders):Observable<any> {
    return this.http.get(GET_EMPLOYEE_LEAVE,{headers});
   }

  //   getleave(){

  // const user = this.cookieService.get('loggedInUser') ;
  // const token = JSON.parse(user).token
  // const headers = new HttpHeaders({
  //   'Authorization': `Bearer ${token}`,
  //   'Accept': 'application/json'
  // });

  // this.http.get<{success:boolean,data:LeaveStat[]}>( GET_EMPLOYEE_LEAVE, { headers })
  //   .subscribe({
  //     next: (res) => {
  //       this.leaveSubject.next(res.data)
  //       console.log('✅ Success:', res)},
  //     error: (err) => console.error('❌ Error:', err)
  //   });

  // }


  getleave(): void {
  const userStr = this.cookieService.get('loggedInUser');
  if (!userStr) {
    console.error('User not logged in or cookie missing');
    return;
  }

  let token: string;
  try {
    token = JSON.parse(userStr)?.token;
  } catch (e) {
    console.error('Invalid user token in cookie', e);
    return;
  }

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json'
  });

  this.http.get<{ success: boolean; data: LeaveStat[] }>(GET_EMPLOYEE_LEAVE, { headers })
    .subscribe({
      next: (res) => {
        if (res.success) {
          this.leaveSubject.next(res.data);
          console.log('✅ Leave data fetched:', res.data);
        } else {
          console.error('❌ Backend responded with success = false');
        }
      },
      error: (err) => console.error('❌ HTTP error:', err)
    });
}

}
