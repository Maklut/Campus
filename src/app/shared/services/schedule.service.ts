import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Schedule } from '../models/schedule.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class ScheduleService {
    private url = `${API_BASE_URL}/schedule`;

    constructor(private http: HttpClient) {}

    getSchedule(): Observable<Schedule[]> {
        return this.http.get<Schedule[]>(this.url);
    }

    addSchedule(s: Schedule): Observable<Schedule> {
        return this.http.post<Schedule>(this.url, s);
    }

    updateSchedule(id: number, s: Schedule): Observable<Schedule> {
        return this.http.put<Schedule>(`${this.url}/${id}`, s);
    }

    deleteSchedule(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}