import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notification } from '../models';

const API_URL = '/api';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  constructor(private http: HttpClient) {}

  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${API_URL}/notifications`);
  }

  markAsRead(id: string): Observable<Notification> {
    return this.http.put<Notification>(`${API_URL}/notifications/${id}/read`, {});
  }
}
