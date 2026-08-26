import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfesseurService {
  private apiUrl = 'http://localhost:3000/api/professeurs';

  constructor(private http: HttpClient) {}

  getProfesseurs(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  deleteProfesseur(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}