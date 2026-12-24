import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Grade } from '../models/grade.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class GradesService {
    private url = `${API_BASE_URL}/grades`;

    constructor(private http: HttpClient) {}

    getGrades(): Observable<Grade[]> {
        return this.http.get<Grade[]>(this.url);
    }

    addGrade(g: Grade): Observable<Grade> {
        return this.http.post<Grade>(this.url, g);
    }

    deleteGrade(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}