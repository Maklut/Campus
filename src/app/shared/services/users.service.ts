import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class UsersService {
    private url = `${API_BASE_URL}/users`;

    constructor(private http: HttpClient) {}

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.url);
    }

    deleteUser(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}