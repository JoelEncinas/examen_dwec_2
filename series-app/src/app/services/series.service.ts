import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Serie {
  _id?: string;
  title: string;
  channel: string;
  rating: number;
  [key: string]: unknown;
}

export interface SeriesResponse {
  data: Serie[];
  [key: string]: unknown;
}

export interface CreateResponse {
  _id?: string;
  id?: string;
  title?: string;
  [key: string]: unknown;
}

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private readonly API_URL = 'https://peticiones.online/api/series';
  private http = inject(HttpClient);

  getAll(): Observable<SeriesResponse> {
    return this.http.get<SeriesResponse>(this.API_URL);
  }

  create(payload: { title: string; channel: string; rating: number }): Observable<CreateResponse> {
    return this.http.post<CreateResponse>(this.API_URL, payload);
  }
}
