import { Routes } from '@angular/router';
import { Error } from '../components/error/error';
import { Login } from '../components/authentication/login/login';
import { RoleLanding } from '../components/role-landing/role-landing';
import { Support } from '../components/support/support';
import { LeaveTypes } from '../components/leave-management/leave-types/leave-types';
import { LeavePolicyConfig } from '../components/leave-management/leave-policy-config/leave-policy-config';
import { Admin } from '../components/admin/admin';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'choose-role', component: RoleLanding },
  { path: 'admin-dashboard', loadComponent: () =>
      import('../components/admin/admin').then((m) => m.Admin)},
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

         {
      path: 'leave',
      loadComponent: () =>
        import('../employee-module/leave-module/leave-tabs/leave-tabs').then(
          (m) => m.LeaveTabs
        ),
      children: [
        {
          path: '',
          redirectTo: 'apply',
          pathMatch: 'full',
        },
        {
          path: 'apply',
          loadComponent: () =>
            import('../employee-module/leave-module/apply-leaves/apply-leaves').then(
              (m) => m.ApplyLeaves
            ),
        },
        {
          path: 'pending',
          loadComponent: () =>
            import('../employee-module/leave-module/pending-leave/pending-leave').then(
              (m) => m.PendingLeave
            ),
        },
        {
          path: 'pending/:id',
          loadComponent: () =>
            import('../employee-module/leave-module/pending-leave-detail/pending-leave-detail').then(
            (m) => m.PendingLeaveDetail
        ),
      },
        {
          path: 'history',
          loadComponent: () =>
            import('../employee-module/leave-module/history-leave/history-leave').then(
              (m) => m.HistoryLeave
            ),
        },
        {
          path: 'history/:id',
          loadComponent: () =>
            import('../employee-module/leave-module/history-leave-detail/history-leave-detail').then(
              (m) => m.HistoryLeaveDetail
            ),
        },
      ],
    }
    ,
    {
      path:'leave-balance',
      loadComponent:() => import('../employee-module/leave-module/leave-balance/leave-balance').then(m => m.LeaveBalance)  ,
    },
    {
      path:'team-leave',
      loadComponent:() => import('../employee-module/leave-module/team-on-leave/team-on-leave').then(m => m.TeamOnLeave),
      children:[
        {
          path:'',
          redirectTo:'pending',
          pathMatch:'full'
        },
        {
          path:'pending',
          loadComponent:() =>import('../employee-module/leave-module/team-on-leave/team-leave-pending/team-leave-pending').then(m => m.TeamLeavePending)
        },
        {
          path:'history',
          loadComponent:() =>import('../employee-module/leave-module/team-on-leave/team-leave-history/team-leave-history').then(m => m.TeamLeaveHistory)
        },
         {
          path:'pending/:id',
          loadComponent:() =>import('../employee-module/leave-module/team-on-leave/team-leave-pending-detail/team-leave-pending-detail').then(m => m.TeamLeavePendingDetail)
        },
        {
          path:'history/:id',
          loadComponent:() =>import('../employee-module/leave-module/team-on-leave/team-leave-pending-detail/team-leave-pending-detail').then(m => m.TeamLeavePendingDetail)
        },

      ]

    }
    ]
  },
  { path: 'support', component: Support },
  { path: 'leave-type', component: LeaveTypes },
  {path: 'leave-policy-config', component: LeavePolicyConfig},
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'Error', component: Error },
  { path: '**', component: Error },
];
