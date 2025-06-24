import { Routes } from '@angular/router';
import { Error } from '../components/error/error';
import { Login } from '../components/authentication/login/login';
export const routes: Routes = [
  {path:'login', component: Login},  
  {path:'', redirectTo:'/login', pathMatch:'full'},
  {path:'Error',component: Error},
  {path:'**', component: Error}
];
