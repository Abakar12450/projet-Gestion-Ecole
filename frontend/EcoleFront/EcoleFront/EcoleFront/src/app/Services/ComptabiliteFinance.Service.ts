import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ComptabiliteFinanceDto } from '../Models/ComptabiliteFinanceDto';
import { environnement } from '../environnement/environnement';


@Injectable({
  providedIn: 'root'
})
export class ComptabiliteFinanceService {
  private apiUrl = `${environnement.apiUrl}/formations`;

  constructor(private http: HttpClient) { }

  // Récupérer toutes les formations actives
  getFormations(): Observable<ComptabiliteFinanceDto[]> {
    return this.http.get<ComptabiliteFinanceDto[]>(this.apiUrl);
  }

  // Récupérer une formation par son ID
  getFormation(id: number): Observable<ComptabiliteFinanceDto> {
    return this.http.get<ComptabiliteFinanceDto>(`${this.apiUrl}/${id}`);
  }

  // Créer une nouvelle formation
  createFormation(formation: ComptabiliteFinanceDto): Observable<ComptabiliteFinanceDto> {
    return this.http.post<ComptabiliteFinanceDto>(this.apiUrl, formation);
  }

  // Mettre à jour une formation existante
  updateFormation(id: number, formation: ComptabiliteFinanceDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, formation);
  }

  // Supprimer (désactiver) une formation
  deleteFormation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Récupérer les formations par domaine
  getFormationsByDomaine(domaine: string): Observable<ComptabiliteFinanceDto[]> {
    return this.http.get<ComptabiliteFinanceDto[]>(`${this.apiUrl}/domaine/${encodeURIComponent(domaine)}`);
  }

  // Récupérer les formations par type
  getFormationsByType(type: string): Observable<ComptabiliteFinanceDto[]> {
    return this.http.get<ComptabiliteFinanceDto[]>(`${this.apiUrl}/type/${encodeURIComponent(type)}`);
  }

  // Récupérer les formations par statut (actif/inactif)
  getFormationsByStatus(isActive: boolean): Observable<ComptabiliteFinanceDto[]> {
    return this.http.get<ComptabiliteFinanceDto[]>(`${this.apiUrl}/active/${isActive}`);
  }

  // Récupérer tous les types de formation disponibles
  getFormationTypes(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/types`);
  }

  // Récupérer tous les domaines de formation disponibles
  getFormationDomaines(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/domaines`);
  }
}