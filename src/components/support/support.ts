import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {LOGIN_BANNER} from '../../shared/constants/imagePath';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { customEmailValidator } from '../../shared/helper/validators/customEmailValidator';

@Component({
  selector: 'app-support',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './support.html',
  styleUrls: ['./support.css','../../assets/css/auth-pages.css'],
  standalone: true
})
export class Support implements OnInit {
  loginBanner :string = '';
  companyBanner :string ='';

  ngOnInit(): void {
    this.loginBanner = LOGIN_BANNER;
  }

  constructor(private router: Router) {
  }

  name = new FormControl('',[
    Validators.required,
    Validators.pattern(/^[A-Za-z\s]+$/)
  ]);

  email = new FormControl('',[
    Validators.required,
    Validators.email,
    customEmailValidator
  ]);

  description = new FormControl('',[
    Validators.required,
  ]);

  issueForm = new FormGroup({
    name : this.name,
    email : this.email,
    description: this.description
  });

  sendIssue(){
    if(this.issueForm.valid){
        console.log("form is valid");
    }
    else{
        console.log("form is not valid");
    }
  }
  redirectToLogin() : void {
    this.router.navigate(['/login']);
  }

}
