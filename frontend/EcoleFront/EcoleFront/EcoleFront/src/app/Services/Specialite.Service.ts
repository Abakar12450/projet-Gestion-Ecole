import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environnement } from '../environnement/environnement';
import { Specialite } from '../Models/Specialite';


@Injectable({
  providedIn: 'root'
})
export class SpecialiteService {
   private apiUrl = `${environnement.apiUrl}/Specialite`;

  constructor(private http: HttpClient) { }

  // POST: api/Specialite/AjouterSpecialite
  ajouterSpecialite(specialite: Specialite): Observable<Specialite> {
    return this.http.post<Specialite>(`${this.apiUrl}/AjouterSpecialite`, specialite);
  }

  // GET: api/Specialite/ListSpecialite
  obtenirToutesLesSpecialites(): Observable<Specialite[]> {
    return this.http.get<Specialite[]>(`${this.apiUrl}/ListSpecialite`);
  }

  // PUT: api/Specialite/ModifierSpecialite/{id}
  modifierSpecialite(id: number, specialite: Specialite): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/ModifierSpecialite/${id}`, specialite);
  }

  // DELETE: api/Specialite/SupprimerSpecialite/{id}
  supprimerSpecialite(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/SupprimerSpecialite/${id}`);
  }

  // GET: api/Specialite/RechercherParNom?nom=SpecialiteName
  rechercherSpecialiteParNom(nom: string): Observable<Specialite[]> {
    const params = new HttpParams().set('nom', nom);
    return this.http.get<Specialite[]>(`${this.apiUrl}/RechercherParNom`, { params });
  }
}