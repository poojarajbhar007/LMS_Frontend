import { Component, OnInit, signal } from '@angular/core';
import {LOGIN_BANNER,COMPANY_BANNER} from '../../../shared/constants/imagePath';
import { CommonModule } from '@angular/common';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { Router,ActivatedRoute  } from '@angular/router';
import { LOGIN_URL } from '../../../shared/constants/urls';
import { ToastrService } from 'ngx-toastr';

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
  constructor(
    public fetchResource: FetchResource,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute
  ) {
  }
 
  ngOnInit(): void {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;

    this.route.queryParams.subscribe(params => {
      const error = params['error'];
      const message = params['message'];

      if (error && message) {
        this.isRegistered.set(false);
      } else {
        this.isRegistered.set(true);
      }
    });
  }

  login(): void {
    window.location.href = LOGIN_URL;
  }

  redirectToSupport() : void {
    this.router.navigate(['/support']);
  }
  
  backToLogin() :void {
    this.isRegistered.set(true);
    // Remove error and message query params from the URL
    this.router.navigate([], {
      queryParams: { error: null, message: null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }
}
