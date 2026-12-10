import {computed, inject, Injectable, signal} from '@angular/core';
import {Router} from '@angular/router';
import {HttpContext} from '@angular/common/http';
import {tap} from 'rxjs';
import {LoginRequest, UserDetails} from './auth.models';
import {AuthApi} from './auth-api';
import {SKIP_ERROR_TOAST} from '../error/error.interceptor';
import {ToastService, ToastState} from '../../shared/toast/toast.service';
import {APP_TEXT} from '../i18n/app-text';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly authApi = inject(AuthApi);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);
  private readonly isLoggedInSignal = signal<boolean>(false);
  private readonly authInitializedSignal = signal<boolean>(false);
  private readonly currentUserSignal = signal<UserDetails | null>(null);
  private readonly logoutLoadingSignal = signal<boolean>(false);

  readonly isLoggedIn = this.isLoggedInSignal.asReadonly();
  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAdmin = computed(() => this.currentUser()?.role === 'ADMIN');
  readonly authInitialized = this.authInitializedSignal.asReadonly();
  readonly logoutLoading = this.logoutLoadingSignal.asReadonly();

  constructor() {
    this.checkAuth().subscribe();
  }

  checkAuth() {
    const context = new HttpContext().set(SKIP_ERROR_TOAST, true);
    return this.authApi.getCurrentUser(context).pipe(
      tap({
        next: (user) => {
          this.isLoggedInSignal.set(true);
          this.currentUserSignal.set(user);
          this.authInitializedSignal.set(true);
        },
        error: () => {
          this.isLoggedInSignal.set(false);
          this.currentUserSignal.set(null);
          this.authInitializedSignal.set(true);
        }
      })
    );
  }

  login(credentials: LoginRequest, context?: HttpContext) {
    return this.authApi.login(credentials, context).pipe(
      tap(user => {
        this.isLoggedInSignal.set(true);
        this.currentUserSignal.set(user);
      })
    );
  }

  logout() {
    this.logoutLoadingSignal.set(true);
    return this.authApi.logout().pipe(
      tap({
        next: () => {
          this.isLoggedInSignal.set(false);
          this.currentUserSignal.set(null);
          this.logoutLoadingSignal.set(false);
          this.toastService.show(ToastState.Success, APP_TEXT.auth.profile.loggedOut);
          this.router.navigate(['/login']);
        },
        error: () => {
          this.logoutLoadingSignal.set(false);
        }
      })
    );
  }
}
