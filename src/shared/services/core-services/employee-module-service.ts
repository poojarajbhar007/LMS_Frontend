import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GET_COMPANY_HOLIDAYS, GET_EMPLOYEE_LEAVE } from '../../constants/urls';
import { BehaviorSubject } from 'rxjs';
import { Holiday, LeaveStat } from '../../models/employee-leaveModels/leave';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class EmployeeModuleService {

  private leaveSubject = new BehaviorSubject<LeaveStat[]>([]);
  private $Holidays = new BehaviorSubject<Holiday[]>([]);
  leave$ = this.leaveSubject.asObservable();
  holiday$ = this.$Holidays.asObservable();

  constructor(private http:HttpClient ,private cookieService:CookieService ) {

   }

    /** Get common auth headers using cookie */
  private getAuthHeaders(): HttpHeaders | null {
    const userStr = this.cookieService.get('loggedInUser');

    if (!userStr) {
      console.error('⚠️ User not logged in or cookie missing');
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
            console.log('✅ Leave data fetched:', res.data);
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
          console.log('✅ Holidays fetched:', res);
        },
        error: (err) => console.error('❌ Error fetching holidays:', err)
      });
  }



  
  //  getEmployeeLeave(headers:HttpHeaders):Observable<any> {
  //   return this.http.get(GET_EMPLOYEE_LEAVE,{headers});
  //  }


//   getleave(): void {
//   const userStr = this.cookieService.get('loggedInUser');
//   if (!userStr) {
//     console.error('User not logged in or cookie missing');
//     return;
//   }

//   let token: string;
//   try {
//     token = JSON.parse(userStr)?.token;
//   } catch (e) {
//     console.error('Invalid user token in cookie', e);
//     return;
//   }

//   const headers = new HttpHeaders({
//     'Authorization': `Bearer ${token}`,
//     'Accept': 'application/json'
//   });

//   this.http.get<{ success: boolean; data: LeaveStat[] }>(GET_EMPLOYEE_LEAVE, { headers })
//     .subscribe({
//       next: (res) => {
//         if (res.success) {
//           this.leaveSubject.next(res.data);
//           console.log('✅ Leave data fetched:', res.data);
//         } else {
//           console.error('❌ Backend responded with success = false');
//         }
//       },
//       error: (err) => console.error('❌ HTTP error:', err)
//     });
// }


// getHolidays(){

//     const userStr = this.cookieService.get('loggedInUser');
//   if (!userStr) {
//     console.error('User not logged in or cookie missing');
//     return;
//   }

//   let token: string;
//   try {
//     token = JSON.parse(userStr)?.token;
//   } catch (e) {
//     console.error('Invalid user token in cookie', e);
//     return;
//   }

//   const headers = new HttpHeaders({
//     'Authorization': `Bearer ${token}`,
//     'Accept': 'application/json'
//   });
//    return this.http.get<Holiday[]>(GET_COMPANY_HOLIDAYS,{headers}).subscribe(
// {
//   next:(res)=>{
//     console.log(res)
//  this.$Holidays.next(res)
//   }
// }

//    )

// }

}
