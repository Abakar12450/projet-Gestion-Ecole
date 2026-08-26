import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environnement } from '../environnement/environnement';
import { EmploiTemps } from '../Models/EmploiTemps';


@Injectable({
  providedIn: 'root'
})
export class EmploiTempsService {
  private apiUrl = `${environnement.apiUrl}/EmploiTemps`;

  constructor(private http: HttpClient) { }

  // Récupère tous les emplois du temps
  getEmploiTemps(): Observable<EmploiTemps[]> {
    return this.http.get<EmploiTemps[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Récupère un emploi du temps par son ID
  getEmploiTempsById(id: number): Observable<EmploiTemps> {
    return this.http.get<EmploiTemps>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Crée un nouvel emploi du temps
  createEmploiTemps(emploiTemps: EmploiTemps): Observable<EmploiTemps> {
    return this.http.post<EmploiTemps>(this.apiUrl, emploiTemps)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Met à jour un emploi du temps existant
  updateEmploiTemps(id: number, emploiTemps: EmploiTemps): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, emploiTemps)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Supprime un emploi du temps par son ID
  deleteEmploiTemps(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Gestion des erreurs
  private handleError(error: any) {
    console.error('Une erreur est survenue:', error);
    let errorMessage = 'Une erreur inconnue est survenue';

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur côté serveur
      if (error.status === 400) {
        errorMessage = error.error || 'Requête invalide';
      } else if (error.status === 404) {
        errorMessage = 'Ressource non trouvée';
      } else if (error.status === 500) {
        errorMessage = error.error || 'Erreur interne du serveur';
      }
    }

    return throwError(errorMessage);
  }
}