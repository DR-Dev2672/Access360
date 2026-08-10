import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Service } from '../models';

const API_URL = '/api';

@Injectable({ providedIn: 'root' })
export class ServiceService {
  constructor(private http: HttpClient) {}

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${API_URL}/services`);
  }

  getServiceById(id: string): Observable<Service> {
    return this.http.get<Service>(`${API_URL}/services/${id}`);
  }
}
