import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { AuthRequest } from '../models/auth-request.model';
import { AuthResponse } from '../models/auth-response.model';
import { Observable } from 'rxjs';
import { UserRequest } from '../../../features/users/models/user-request.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  http = inject(HttpClient)
  apiUrl = 'http://localhost:9090/v1/auth';
  user = signal<AuthResponse | null>(null);
  loading = signal(true);
  
  readonly isLoggedIn = computed(() => this.user() !== null);

  constructor() { }

  login(authRequest: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, authRequest, { withCredentials: true});
  }

  register(userRequest: UserRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, userRequest, { withCredentials: true });
  }

  logout() {
    return this.http.get<void>(`${this.apiUrl}/logout`, { withCredentials: true });
  }

  refresh() {
    return this.http.get<void>(`${this.apiUrl}/refresh`, { withCredentials: true });
  }

  me() {
    return this.http.get<AuthResponse>(`${this.apiUrl}/me`, { withCredentials: true });
  }

  getUser() {
    return this.user.asReadonly();
  }

  hasAuthority(role: string): boolean {
    return this.user()?.roles.some(r => r.name === role) ?? false;
  }
}
