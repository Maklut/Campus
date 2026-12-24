import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Session } from '../models/session.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class SessionsService {
    private url = `${API_BASE_URL}/sessions`;

    constructor(private http: HttpClient) {}

    getSessions(): Observable<Session[]> {
        return this.http.get<Session[]>(`${this.url}?_sort=loginAt&_order=desc`);
    }

    deleteSession(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}