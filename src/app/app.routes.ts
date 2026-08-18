    import { Routes } from '@angular/router';
    import { LoginPageComponent } from './auth/pages/login-page/login-page.component';
    import { RegisterPageComponent } from './auth/pages/register-page/register-page.component';
    import { DashboardComponent } from './dashboard/pages/dashboard.component';

    export const routes: Routes = [
      { path: '', redirectTo: '/login', pathMatch: 'full' },
      { path: 'login', component: LoginPageComponent },
      { path: 'register', component: RegisterPageComponent },
      {path: 'dashboard', component: DashboardComponent}
    ];
