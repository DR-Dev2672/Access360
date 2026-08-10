import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Subscription } from '../models';

const API_URL = '/api';

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  constructor(private http: HttpClient) {}

  getSubscriptions(): Observable<Subscription[]> {
    return this.http.get<Subscription[]>(`${API_URL}/subscriptions`);
  }

  getSubscriptionById(id: string): Observable<Subscription> {
    return this.http.get<Subscription>(`${API_URL}/subscriptions/${id}`);
  }

  purchaseSubscription(payload: Partial<Subscription>): Observable<Subscription> {
    return this.http.post<Subscription>(`${API_URL}/subscriptions`, payload);
  }

  renewSubscription(id: string): Observable<Subscription> {
    return this.http.post<Subscription>(`${API_URL}/subscriptions/${id}/renew`, {});
  }
}
