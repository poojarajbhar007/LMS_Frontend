import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CookieService} from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoggedInUser } from '../../models/LoggedInUser';
import { LOGIN_URL } from '../../constants/urls';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import { loginResponse } from '../../models/responseModels/loginResponse';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Authentication {

  constructor(private http : HttpClient, 
    private cookieService: CookieService,
    private router:Router,
    private tostr : ToastrService
  ) { }

  setLoggedInUser(loggedInUser: LoggedInUser): boolean{
      try {
        this.cookieService.set('loggedInUser', JSON.stringify(loggedInUser));
        return true;
      } catch (error) {
        console.error('Failed to set logged in user detail:', error);
        return false;
      }
  }
  
  isUserLoggedIn(): boolean{
    try {
      const user = this.cookieService.get('loggedInUser');
      if (!user) return false;
      const LoggedInUser: LoggedInUser = JSON.parse(user);
      return LoggedInUser.isLoggedIn;
    } catch (error) {
      console.error('Error while checking login status:', error);
      return false;
    }
  }

  getLoggedInUserEmail():string{
    try {
      const user = this.cookieService.get('loggedInUser');
      if (!user) return '';
      const LoggedInUser: LoggedInUser = JSON.parse(user);
      return LoggedInUser.emailId;
    } catch (error) {
      console.error('Error while getting email:', error);
      return '';
    }
  }

  getLoggedInUserRole():string{
    try {
      const user = this.cookieService.get('loggedInUser');
      if (!user) return '';
      const LoggedInUser: LoggedInUser = JSON.parse(user);
      return LoggedInUser.role;
    } catch (error) {
      console.error('Error while getting email:', error);
      return '';
    }
  }

  getLoggedInUserToken():string{
    try {
      const user = this.cookieService.get('loggedInUser');
      if (!user) return '';
      const LoggedInUser: LoggedInUser = JSON.parse(user);
      return LoggedInUser.token;
    } catch (error) {
      console.error('Error while getting token:', error);
      return '';
    }
  }

  getLoggedInUserName(): string {
    try {
      const user = this.cookieService.get('loggedInUser');
      if (!user) return '';
      const LoggedInUser = JSON.parse(user);
      return LoggedInUser.name || '';
    } catch (error) {
      console.error('Error while getting name:', error);
      return '';
    }
  }

  removeToken(): void{
     this.cookieService.delete('loggedInUser');
  }

  logout(){
    this.removeToken();
    this.router.navigateByUrl('/');
  }

  navigateToErrorPage(){
    this.router.navigateByUrl('/Error');
  }
}

