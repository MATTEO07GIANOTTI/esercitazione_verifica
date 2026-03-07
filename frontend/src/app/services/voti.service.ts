import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export interface Voto {
  id: number;
  student_name: string;
  subject: string;
  grade: number;
  created_at: string;
}

@Injectable({ providedIn: 'root' })
export class VotiService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  private authHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.token}` });
  }

  getVoti(): Observable<Voto[]> {
    return this.http.get<Voto[]>(`${environment.apiUrl}/votes`, { headers: this.authHeaders() });
  }

  addVoto(payload: { student_name: string; subject: string; grade: number }): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/votes`, payload, {
      headers: this.authHeaders()
    });
  }
}
