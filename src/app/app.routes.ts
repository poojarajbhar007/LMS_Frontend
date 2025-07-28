import { Routes } from '@angular/router';
import { Error } from '../components/error/error';
import { Login } from '../components/authentication/login/login';
import { RoleLanding } from '../components/role-landing/role-landing';
import { Support } from '../components/support/support';
import { LeaveTypes } from '../components/leave-management/leave-types/leave-types';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'choose-role', component: RoleLanding },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('../components/dashboard/dashboard').then((m) => m.Dashboard),
    children: [
      { path: '', redirectTo: '/dashboard/home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () =>
          import('../components/home/home').then((m) => m.Home),
      },
      {
        path: 'employee',
        loadComponent: () =>
          import('../components/employee-management/employee-management').then(
            (m) => m.EmployeeManagement
          ),
      },
      {
        path: 'save',
        loadComponent: () =>
          import(
            '../components/employee-management/add-employee/add-employee'
          ).then((m) => m.AddEmployee),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('../components/employee-management/profile/profile').then(
            (m) => m.Profile
          ),
      },
      {
        path: 'admin',
        loadComponent: () =>
          import('../components/admin-management/admin-management').then(
            (m) => m.AdminManagement
          ),
      },
      {
        path: 'leave',
        loadComponent: () =>
          import('../components/leave-management/leave-management').then(
            (m) => m.LeaveManagement
          ),
      },
    ],
  },
  {
    path: 'employee-dashboard',
    loadComponent: () =>
      import('../employee-module/employee-dashboard/employee-dashboard').then(
        (m) => m.EmployeeDashboard
      ),
    children: [
      { path: '', redirectTo: '/employee-dashboard/home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () =>
          import('../employee-module/employee-home/employee-home').then(
            (m) => m.EmployeeHome
          ),
      },
    ],
  },
  { path: 'support', component: Support },
  { path: 'leave-type', component: LeaveTypes },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'Error', component: Error },
  { path: '**', component: Error },
];
