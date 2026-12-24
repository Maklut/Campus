import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Group } from '../models/group.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class GroupsService {
    private url = `${API_BASE_URL}/groups`;

    constructor(private http: HttpClient) {}

    getGroups(): Observable<Group[]> {
        return this.http.get<Group[]>(this.url);
    }
}