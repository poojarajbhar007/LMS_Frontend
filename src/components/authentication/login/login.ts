import { Component, OnInit, signal } from '@angular/core';
import {LOGIN_BANNER,COMPANY_BANNER} from '../../../shared/constants/imagePath';
import { CommonModule } from '@angular/common';
import { Authentication } from '../../../shared/services/authentication/authentication';
import { loginResponse } from '../../../shared/models/responseModels/loginResponse';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import {ToastrService} from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css','../../../assets/css/auth-pages.css'],
  standalone: true
})

export class Login implements OnInit {
  loginBanner :string = '';
  companyBanner :string ='';
  isRegistered = signal(true);
  constructor(private authentication: Authentication,
    public fetchResource: FetchResource,
    private toastr: ToastrService,
    private router: Router) {
  }
 
  ngOnInit(): void {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
  }

  async login(): Promise<void> {
    const result = await this.fetchResource.fetch<loginResponse>(
      this.authentication.login()
    );
    if (result) {
      this.toastr.success('Login successful', 'Success');
      this.router.navigate(['/welcome']);
    } 
    else {
      const error = this.fetchResource.error();
      if (typeof error === 'object' && error !== null) {
        const { message, status } = error;
        if(status == 403)
          this.isRegistered.set(false);
        else
          this.toastr.error(message || 'Login failed', 'Error');
      } else {
        this.toastr.error(error || 'Login failed', 'Error');
      }
    }
  }

  redirectToSupport() : void {
    this.router.navigate(['/support']);
  }
  
  backToLogin() :void {
    this.isRegistered.set(true);
  }
}
