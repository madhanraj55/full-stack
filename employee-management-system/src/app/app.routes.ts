import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeForm } from './components/employee-form/employee-form';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: Home
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'employees',
    component: EmployeeList,
    canActivate: [authGuard]
  },

  {
    path: 'add-employee',
    component: EmployeeForm,
    canActivate: [authGuard]
  },

  {
    path: 'edit-employee/:id',
    component: EmployeeForm,
    canActivate: [authGuard]
  }

];