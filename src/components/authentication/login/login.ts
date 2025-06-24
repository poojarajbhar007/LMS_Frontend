import { Component, OnInit } from '@angular/core';
import "tailwindcss";
import {LOGIN_BANNER,COMPANY_BANNER} from '../../../shared/constants/imagePath';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css','../../../assets/css/auth-pages.css'],
})

export class Login implements OnInit {
  loginBanner :string = '';
  companyBanner :string ='';
  
  constructor() {
  }
 
  ngOnInit(): void {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
  }

  login () :void {
    console.log("Login button clicked");
  }
}
