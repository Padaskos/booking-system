import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpContext} from '@angular/common/http';
import {LoginRequest, RegisterRequest, UserDetails} from './auth.models';
import {Observable} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly http = inject(HttpClient);

  register(request: RegisterRequest, context?: HttpContext): Observable<void> {
    return this.http.post<void>('/api/auth/register', request, { context });
  }

  login(request: LoginRequest, context?: HttpContext): Observable<UserDetails> {
    return this.http.post<UserDetails>('/api/auth/login', request, { context });
  }

  getCurrentUser(context?: HttpContext): Observable<UserDetails> {
    return this.http.get<UserDetails>('/api/auth/me', { context });
  }

  logout(): Observable<void> {
    return this.http.post<void>('/api/auth/logout', null);
  }
}
