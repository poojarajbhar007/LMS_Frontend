import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { APPLY_LEAVE, CANCEL_APPLIED_LEAVE, EMPLOYEES_API, GET_COMPANY_HOLIDAYS, GET_EMPLOYEE, GET_EMPLOYEE_LEAVE, LEAVE_HISTORY, MANAGER_LEAVE_STATUS_ACTION, MANAGER_TEAM_LEAVES } from '../../constants/urls';
import { BehaviorSubject, map, Observable, of, switchMap, tap } from 'rxjs';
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
  private leaveHistory = new BehaviorSubject<LeaveHistory[]>([]); 
  leaveHistory$ = this.leaveHistory.asObservable();

  teamLeaveHistory = new BehaviorSubject<LeaveHistory[]>([]); 
  teamLeaveHistory$ = this.teamLeaveHistory.asObservable();

  private employeeSubject = new BehaviorSubject<Employee | null>(null);
  employee$ = this.employeeSubject.asObservable();

  private managerSubject = new BehaviorSubject<Employee | null>(null);
  manager$ = this.managerSubject.asObservable();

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


 getEmployee(id: string): Observable<Employee> {
  return this.http
    .get<{ message: string; employee: Employee }>(`${GET_EMPLOYEE}/${id}`)
    .pipe(
      map(res => res.employee)   // extract only employee
    );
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

getTeamLeaveHistory(): void {
  this.http.get<{ requests: LeaveHistory[] }>(MANAGER_TEAM_LEAVES).pipe(
    map(res => res.requests),
    tap(requests => this.teamLeaveHistory.next(requests))
  ).subscribe();
}



loadEmployeeAndManager(): void {

   const user = this.cookieService.get('loggedInUser');
   const userId = JSON.parse(user).userId;

  if (userId) {
    this.http
      .get<{ message: string; employee: Employee }>(`${GET_EMPLOYEE}/${userId}`)
      .pipe(
        map(res => res.employee),
        tap(emp => this.employeeSubject.next(emp)),
        switchMap(emp =>
          emp.assigning_manager
            ? this.http
                .get<{ message: string; employee: Employee }>(
                  `${GET_EMPLOYEE}/${emp.assigning_manager}`
                )
                .pipe(map(res => res.employee))
            : of(null)
        )
      )
      .subscribe(manager => {
        this.managerSubject.next(manager);
      });

    }
  }


updateLeaveStatus(leaveId: number, status: 'approved' | 'rejected') {
  return this.http.post(`${MANAGER_LEAVE_STATUS_ACTION}/${leaveId}`, { status });
}

withdrawLeave(leaveId:number):any {
    return this.http.post(`${CANCEL_APPLIED_LEAVE}/${leaveId}`,{});
    // return this.http.post(`${GET_EMPLOYEE}/${leaveId}`)
}



}
