import { Component, OnInit } from '@angular/core';
import {LOGIN_BANNER,COMPANY_BANNER} from '../../shared/constants/imagePath';
import { CommonModule,Location  } from '@angular/common';
import { Role } from '../../shared/constants/role';
import { RoleService } from '../../shared/services/core-services/role';
import { FetchResource } from '../../shared/services/generic/fetch-resource';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { roleRequest } from '../../shared/models/requestModels/roleRequest';
import { roleSelectionResponse } from '../../shared/models/responseModels/roleSelectionResponse';
import { LoggedInUser } from '../../shared/models/LoggedInUser';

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
  Role = Role;
  AdminCategory :string | undefined;
  roles: string[] = [];


  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private roleService: RoleService,
    private fetchResource: FetchResource,
    private toastr: ToastrService,
    private router: Router,
    private cookieService: CookieService
  ) { }

  async ngOnInit(): Promise<void> {

    this.route.queryParamMap.subscribe(params => {
      const rolesParam = params.get('roles');
      if (rolesParam) {
        try {
          const rolesParam = params.get('roles');
          const rolesArray = rolesParam?.split(',') ?? [];

          console.log('rolesParam:', rolesParam);
          console.log('rolesArray:', rolesArray);
          console.log('rolesArray length:', rolesArray.length);

          if (Array.isArray(rolesArray) && rolesArray.length === 3) {
            console.log('Setting as Super Admin');
            this.AdminCategory = 'Super Admin';
          } else {
            console.log('Setting as Admin');
            this.AdminCategory = 'Admin';
          }
        } catch (err) {
          console.error("Invalid roles format", err);
        }
      }
    });
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
    const token = this.route.snapshot.queryParamMap.get('token');
    if (!token) {
      this.toastr.error('Session token not found');
      return Promise.reject('Session token not found');
    }

    this.cookieService.set('session_token', token, { expires: 1 });
    this.location.replaceState(this.router.url.split('?')[0]); 
    this.toastr.success('Select role to continue', 'Success');

    return Promise.resolve();
  }

  get adminRole(): Role {
  return this.AdminCategory === 'Super Admin' ? Role.SuperAdmin : Role.Admin;
  }

  async selectRole(role: Role): Promise<void> {
    const session_token = this.cookieService.get('session_token');
    
    const request: roleRequest = {
      session_token: session_token,
      role: role
    };
    
    try {
      const result = await this.fetchResource.fetch<roleSelectionResponse>(
        this.roleService.selectRole(request)
      );
      if (result !== null && result !== undefined) {
        const loggedInUser: LoggedInUser = {
          userId: result.user.employee_id,
          name: result.user.name,
          emailId: result.user.email,
          token: result.token,
          isLoggedIn: true,
          role: result.user.roles[0]?.name ?? '',
          designation: result.user.designation,
          status: result.user.status,
          joining_date: result.user.joining_date,
          phone_number: result.user.phone_number,
          dob: result.user.dob,
          gender: result.user.gender,
          bloodgroup: result.user.bloodgroup,
          address: result.user.address,
          work_location: result.user.work_location,
          created_at: result.user.created_at,
          updated_at: result.user.updated_at,
        };
        localStorage.setItem("adminToken", loggedInUser.token);
        this.cookieService.set('loggedInUser', JSON.stringify(loggedInUser)); 
        this.toastr.success('Welcome ' + loggedInUser.name, 'Success');
        if(role == Role.SuperAdmin ){
            this.router.navigate(['/dashboard']);
        }
        if(role == Role.Employee){
          this.router.navigate(['/employee-dashboard'])
        }
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === 'object' && error.message) {
          this.toastr.error(error.message, 'Error');
        } else {
          this.toastr.error('Role selection failed', 'Error');
        }
      }
    } catch (error) {
      this.toastr.error('Role selection failed', 'Error');
    }
  }
}

