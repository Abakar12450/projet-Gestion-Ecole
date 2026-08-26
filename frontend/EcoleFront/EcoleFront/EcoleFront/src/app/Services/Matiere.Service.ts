// matiere.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environnement } from '../environnement/environnement';
import { Matiere } from '../Models/Matiere';


@Injectable({
  providedIn: 'root'
})
export class MatiereService {
  private apiUrl = `${environnement.apiUrl}/Matieres`;

  constructor(private http: HttpClient) { }

  // Ajouter une matière
  ajouterMatiere(matiere: Matiere): Observable<Matiere> {
    return this.http.post<Matiere>(`${this.apiUrl}/AjouterMatiere`, matiere);
  }

  // Obtenir toutes les matières
  obtenirToutesLesMatieres(): Observable<Matiere[]> {
    return this.http.get<Matiere[]>(`${this.apiUrl}/ListMatiere`);
  }

  // Modifier une matière
  modifierMatiere(id: number, matiere: Matiere): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/ModifierMatiere/${id}`, matiere);
  }

  // Supprimer une matière
  supprimerMatiere(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/SupprimerMatiere/${id}`);
  }

  // Rechercher des matières par nom
  rechercherParNom(nom: string): Observable<Matiere[]> {
    const params = new HttpParams().set('nom', nom);
    return this.http.get<Matiere[]>(`${this.apiUrl}/RechercherParNom`, { params });
  }

  // Obtenir une matière par ID (si nécessaire)
  obtenirMatiereParId(id: number): Observable<Matiere> {
    return this.http.get<Matiere>(`${this.apiUrl}/${id}`);
  }
}