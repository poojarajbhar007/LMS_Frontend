import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { APPLY_LEAVE, EMPLOYEES_API, GET_COMPANY_HOLIDAYS, GET_EMPLOYEE, GET_EMPLOYEE_LEAVE, LEAVE_HISTORY } from '../../constants/urls';
import { BehaviorSubject, map, Observable, of } from 'rxjs';
import { ApplyLeaveResponse, Holiday, LeaveHistory, LeaveHistoryApiResponse, LeaveStat } from '../../models/employee-leaveModels/leave';
import { CookieService } from 'ngx-cookie-service';
import { Employee } from '../../models/responseModels/Employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeModuleService {

  private leaveSubject = new BehaviorSubject<LeaveStat[]>([]);
  private $Holidays = new BehaviorSubject<Holiday[]>([]);
  leave$ = this.leaveSubject.asObservable();
  holiday$ = this.$Holidays.asObservable();
  leaveHistory = new BehaviorSubject<LeaveHistory[]>([]); 
  leaveHistory$ = this.leaveHistory.asObservable()

  constructor(private http:HttpClient ,private cookieService:CookieService ) {

   }

    /** Get common auth headers using cookie */
  private getAuthHeaders(): HttpHeaders | null {
    const userStr = this.cookieService.get('loggedInUser');

    if (!userStr) {
      // console.error('⚠️ User not logged in or cookie missing');
      return null;
    }

    try {
      const token = JSON.parse(userStr)?.token;
      return new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      });
    } catch (e) {
      console.error('⚠️ Invalid token in cookie', e);
      return null;
    }
  }


   /** Fetch employee leave data and update observable */
  fetchEmployeeLeave(): void {
    const headers = this.getAuthHeaders();
    if (!headers) return;

    this.http.get<{ success: boolean; data: LeaveStat[] }>(GET_EMPLOYEE_LEAVE, { headers })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.leaveSubject.next(res.data);
          } else {
            console.warn('❌ Leave fetch failed: success=false');
          }
        },
        error: (err) => console.error('❌ Error fetching leave data:', err)
      });
  }


   /** Fetch company holidays and update observable */
  fetchCompanyHolidays(): void {
    const headers = this.getAuthHeaders();
    if (!headers) return;

    this.http.get<Holiday[]>(GET_COMPANY_HOLIDAYS, { headers })
      .subscribe({
        next: (res) => {
          this.$Holidays.next(res);
        },
        error: (err) => console.error('❌ Error fetching holidays:', err)
      });
  }

  applyLeave(data:any) : any  {
    const headers = this.getAuthHeaders();
    if (!headers) return;

    return this.http.post(APPLY_LEAVE,data,{headers});

  }

  getAllEmployees(){
    const headers = this.getAuthHeaders();
    if (!headers) return;

    return this.http.get(EMPLOYEES_API,{headers});

  }


// getLeavesHistory(): Observable<LeaveHistory[]> {
 
//   return this.http.get<LeaveHistoryApiResponse>(LEAVE_HISTORY ).pipe(map( res => res.data))  ;
// }


getLeavesHistory():void {
 
   this.http.get<LeaveHistoryApiResponse>(LEAVE_HISTORY).pipe(map(res => res.data)).subscribe(
    {
      next:(res)=>{
        this.leaveHistory.next(res)
      }
    }
   )  ;
}



}
