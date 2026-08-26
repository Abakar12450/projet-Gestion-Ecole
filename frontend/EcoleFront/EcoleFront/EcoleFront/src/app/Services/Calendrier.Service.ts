import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environnement } from '../environnement/environnement';
import { Calendrier } from '../Models/Calendrier';


@Injectable({
  providedIn: 'root'
})
export class CalendrierService {
  private apiUrl = `${environnement.apiUrl}/Calendrier`;

  constructor(private http: HttpClient) { }

  // Ajoute un nouvel événement de calendrier
  ajouterCalendrier(calendrierDTO: Calendrier): Observable<Calendrier> {
    return this.http.post<Calendrier>(`${this.apiUrl}/AjouterCalendrier`, calendrierDTO);
  }

  // Récupère tous les événements de calendrier
  obtenirTousLesCalendriers(): Observable<Calendrier[]> {
    return this.http.get<Calendrier[]>(`${this.apiUrl}/ListCalendrier`);
  }

  // Récupère un événement de calendrier par son ID
  obtenirCalendrierParId(id: number): Observable<Calendrier> {
    return this.http.get<Calendrier>(`${this.apiUrl}/CalendrierById/${id}`);
  }

  // Met à jour un événement de calendrier existant
  modifierCalendrier(id: number, calendrier: Calendrier): Observable<Calendrier> {
    return this.http.put<Calendrier>(`${this.apiUrl}/ModifierCalendrier/${id}`, calendrier);
  }

  // Supprime un événement de calendrier par son ID
  supprimerCalendrier(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/SupprimerCalendrier/${id}`);
  }

  // Recherche des événements par titre
  rechercherParTitre(titre: string): Observable<Calendrier[]> {
    const params = new HttpParams().set('titre', titre);
    return this.http.get<Calendrier[]>(`${this.apiUrl}/RechercherParTitre`, { params });
  }
}