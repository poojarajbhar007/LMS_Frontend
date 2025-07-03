import { Routes } from '@angular/router';
import { Error } from '../components/error/error';
import { Login } from '../components/authentication/login/login';
import { RoleLanding } from '../components/role-landing/role-landing';
import { Support } from '../components/support/support';
import { Component } from '@angular/core';
import { Dashboard } from '../components/dashboard/dashboard';
export const routes: Routes = [
  {path:'login', component: Login},  
  {path:'choose-role', component: RoleLanding}, 
  {path: 'dashboard', component: Dashboard},
  {path: 'support', component: Support},
  {path:'', redirectTo:'/login', pathMatch:'full'},
  {path:'Error',component: Error},
  {path:'**', component: Error}
];
