import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, switchMap, of } from 'rxjs';
import { User } from '../models/user.model';
import { Session } from '../models/session.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private usersUrl = `${API_BASE_URL}/users`;
    private sessionsUrl = `${API_BASE_URL}/sessions`;

    constructor(private http: HttpClient) {}

    login(email: string, password: string): Observable<User[]> {
        return this.http.get<User[]>(`${this.usersUrl}?email=${email}&password=${password}`)
            .pipe(
                tap(users => {
                    if (users.length) {
                        window.localStorage.setItem('user', JSON.stringify(users[0]));
                    }
                }),
                switchMap(users => {
                    if (!users.length) return of(users);
                    const s = new Session(
                        users[0].id!,
                        users[0].email,
                        users[0].fio,
                        new Date().toISOString(),
                        this.detectBrowser()
                    );
                    return this.http.post<Session>(this.sessionsUrl, s).pipe(
                        switchMap(() => of(users))
                    );
                })
            );
    }

    signup(user: User): Observable<User> {
        return this.http.post<User>(this.usersUrl, user);
    }

    logout(): void {
        window.localStorage.removeItem('user');
    }

    getUser(): User {
        return JSON.parse(window.localStorage.getItem('user') || '{}');
    }

    isLoggedIn(): boolean {
        return !!window.localStorage.getItem('user');
    }

    hasRole(role: string): boolean {
        return this.getUser().role === role;
    }

    private detectBrowser(): string {
        const ua = navigator.userAgent;
        if (ua.includes('Chrome')) return 'Chrome / ' + (ua.includes('Windows') ? 'Windows' : 'Other');
        if (ua.includes('Firefox')) return 'Firefox';
        if (ua.includes('Safari')) return 'Safari';
        return 'Unknown';
    }
}