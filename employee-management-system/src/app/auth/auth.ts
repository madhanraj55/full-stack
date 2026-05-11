import { Injectable, Inject, PLATFORM_ID } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable, BehaviorSubject } from 'rxjs';

import { tap } from 'rxjs/operators';

import { jwtDecode } from 'jwt-decode';

import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})

export class AuthService {

  private apiUrl = 'http://localhost:3000/auth';

  private tokenKey = 'authToken';

  private currentUserSubject =
    new BehaviorSubject<any>(null);

  public currentUser$ =
    this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,

    @Inject(PLATFORM_ID)
    private platformId: Object
  ) {

    const token = this.getToken();

    if (token) {

      this.setCurrentUserFromToken(token);

    }

  }

  register(
    user: {
      email: string;
      password: string;
    }
  ): Observable<any> {

    return this.http
      .post(`${this.apiUrl}/register`, user)
      .pipe(

        tap((response: any) => {

          if (response.accessToken) {

            this.setToken(response.accessToken);

            this.setCurrentUserFromToken(
              response.accessToken
            );

          }

        })

      );

  }

  login(
    credentials: {
      email: string;
      password: string;
    }
  ): Observable<any> {

    return this.http
      .post(`${this.apiUrl}/login`, credentials)
      .pipe(

        tap((response: any) => {

          if (response.accessToken) {

            this.setToken(response.accessToken);

            this.setCurrentUserFromToken(
              response.accessToken
            );

          }

        })

      );

  }

  logout(): void {

    this.removeToken();

    this.currentUserSubject.next(null);

  }

  isLoggedIn(): boolean {

    const token = this.getToken();

    if (!token) {

      return false;

    }

    try {

      const decoded: any =
        jwtDecode(token);

      return decoded.exp >
        Date.now() / 1000;

    } catch {

      return false;

    }

  }

  getToken(): string | null {

    if (
      isPlatformBrowser(this.platformId)
    ) {

      return localStorage.getItem(
        this.tokenKey
      );

    }

    return null;

  }

  private setToken(
    token: string
  ): void {

    if (
      isPlatformBrowser(this.platformId)
    ) {

      localStorage.setItem(
        this.tokenKey,
        token
      );

    }

  }

  private removeToken(): void {

    if (
      isPlatformBrowser(this.platformId)
    ) {

      localStorage.removeItem(
        this.tokenKey
      );

    }

  }

  private setCurrentUserFromToken(
    token: string
  ): void {

    try {

      const decoded: any =
        jwtDecode(token);

      this.currentUserSubject.next(
        decoded
      );

    } catch {

      this.currentUserSubject.next(null);

    }

  }

  getCurrentUser(): any {

    return this.currentUserSubject.value;

  }

}