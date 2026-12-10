import {Routes} from '@angular/router';
import {authGuard} from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: 'resources',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./resources/resources-page/resources-page').then(
        component => component.ResourcesPage,
      ),
  },
  {
    path: 'resources/:resourceId/bookings',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./bookings/bookings-page/bookings-page').then(
        component => component.BookingsPage,
      ),
  },
  {
    path: 'bookings',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./bookings/bookings-page/bookings-page').then(
        component => component.BookingsPage,
      ),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login-page/login-page').then(
        component => component.LoginPage,
      ),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register-page/register-page').then(
        component => component.RegisterPage,
      ),
  },
  {
    path: '',
    redirectTo: 'resources',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'resources',
  },
];
