import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Disponibilite } from '../Models/Disponibilite';
import { environnement } from '../environnement/environnement';

@Injectable({
  providedIn: 'root'
})
export class DisponibiliteService {
  private apiUrl = `${environnement.apiUrl}/Disponibilite`;

  constructor(private http: HttpClient) { }

  // Ajouter une disponibilité
  ajouterDisponibilite(disponibilite: Disponibilite): Observable<Disponibilite> {
    return this.http.post<Disponibilite>(`${this.apiUrl}/AjouterDisponibilite`, disponibilite);
  }

  // Obtenir toutes les disponibilités
  obtenirToutesLesDisponibilites(): Observable<Disponibilite[]> {
    return this.http.get<Disponibilite[]>(`${this.apiUrl}/ListDisponibilite`);
  }

  // Obtenir une disponibilité par ID
  obtenirDisponibiliteParId(id: number): Observable<Disponibilite> {
    return this.http.get<Disponibilite>(`${this.apiUrl}/DisponibiliteById/${id}`);
  }

  // Modifier une disponibilité
  modifierDisponibilite(id: number, disponibilite: Disponibilite): Observable<any> {
    return this.http.put(`${this.apiUrl}/ModifierDisponibilite/${id}`, disponibilite);
  }

  // Supprimer une disponibilité
  supprimerDisponibilite(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/SupprimerDisponibilite/${id}`);
  }

  // Rechercher par statut
  rechercherParStatut(statut: string): Observable<Disponibilite[]> {
    return this.http.get<Disponibilite[]>(`${this.apiUrl}/RechercherParStatut?statut=${statut}`);
  }
}