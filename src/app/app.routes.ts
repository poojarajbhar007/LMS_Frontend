import { Routes } from '@angular/router';
import { Error } from '../components/error/error';
import { Login } from '../components/authentication/login/login';
import { RoleLanding } from '../components/role-landing/role-landing';
import { Support } from '../components/support/support';
export const routes: Routes = [
  {path:'login', component: Login},  
  {path:'welcome', component: RoleLanding}, 
  {path: 'support',component: Support},
  {path:'', redirectTo:'/support', pathMatch:'full'},
  {path:'Error',component: Error},
  {path:'**', component: Error}
];
