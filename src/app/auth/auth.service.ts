import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = '/api';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${API_URL}/login`, credentials);
  }

  register(payload: { firstName: string; lastName: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${API_URL}/register`, payload);
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  setToken(token: string): void {
    localStorage.setItem('access_token', token);
  }

  logout(): void {
    localStorage.removeItem('access_token');
  }

  isTokenValid(): boolean {
    return !!this.getToken();
  }
}
