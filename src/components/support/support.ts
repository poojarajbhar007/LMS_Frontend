import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {LOGIN_BANNER,COMPANY_BANNER} from '../../shared/constants/imagePath';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { customEmailValidator } from '../../shared/helper/validators/customEmailValidator';
import { ToastrService } from 'ngx-toastr';
import { supportRequest } from '../../shared/models/requestModels/supportRequest';
import { FetchResource } from '../../shared/services/generic/fetch-resource';
import { Support as SupportService} from '../../shared/services/core-services/support';
import { Loader } from "../loader/loader";

@Component({
  selector: 'app-support',
  imports: [CommonModule, ReactiveFormsModule, Loader],
  templateUrl: './support.html',
  styleUrls: ['./support.css','../../assets/css/auth-pages.css'],
  standalone: true
})
export class Support implements OnInit {
  loginBanner :string = '';
  companyBanner :string ='';
  isLoading: boolean = false;

  ngOnInit(): void {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
  }

  constructor(private router: Router, 
    private supportService: SupportService,
    private toastr: ToastrService,
    private fetchResource: FetchResource
    ) {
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

  async sendIssue(){
    this.isLoading = true;
    if(this.issueForm.valid){
      const payload: supportRequest = {
        name: this.issueForm.value.name || '',
        email: this.issueForm.value.email || '',
        description: this.issueForm.value.description || ''
      };      
      try {
        const result = await this.fetchResource.fetch<any>(
              this.supportService.addIssueRequest(payload)
        );
        if (result !== null && result !== undefined) {
          this.toastr.success('Request submitted successfully', 'Success');
          this.isLoading = false;
          this.router.navigate(['/login']);
        } 
        else{
          const error = this.fetchResource.error();
          if (error && typeof error === 'object' && error.message) {
            this.isLoading = false;
            this.toastr.error(error.message, 'Error');
          } else {
            this.toastr.success('Request submitted successfully', 'Success');
            this.isLoading = false;
            this.router.navigate(['/login']);
          }
        }
      } catch (error) {
        this.isLoading = false;
        this.toastr.error('Request submission failed', 'Error');
      }
    }
  }

  redirectToLogin() : void {
    this.router.navigate(['/login']);
  }
}
