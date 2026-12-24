import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Subject } from '../models/subject.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class SubjectsService {
    private url = `${API_BASE_URL}/subjects`;

    constructor(private http: HttpClient) {}

    getSubjects(): Observable<Subject[]> {
        return this.http.get<Subject[]>(this.url);
    }

    addSubject(s: Subject): Observable<Subject> {
        return this.http.post<Subject>(this.url, s);
    }

    updateSubject(id: number, s: Subject): Observable<Subject> {
        return this.http.put<Subject>(`${this.url}/${id}`, s);
    }

    deleteSubject(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}