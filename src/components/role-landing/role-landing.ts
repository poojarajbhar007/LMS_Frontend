import { Component, OnInit } from '@angular/core';
import {LOGIN_BANNER,COMPANY_BANNER} from '../../shared/constants/imagePath';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-role-landing',
  imports: [CommonModule],
  templateUrl: './role-landing.html',
  styleUrls: ['./role-landing.css','../../assets/css/auth-pages.css'],
  standalone: true
})
export class RoleLanding implements OnInit {
  loginBanner :string = '';
  companyBanner :string ='';

  ngOnInit(): void {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
  }
}
