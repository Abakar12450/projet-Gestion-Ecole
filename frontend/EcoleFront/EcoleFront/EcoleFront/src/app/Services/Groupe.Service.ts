import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environnement } from '../environnement/environnement';
import { Groupe } from '../Models/Groupe';


@Injectable({
  providedIn: 'root'
})
export class GroupeService {
  private apiUrl = `${environnement.apiUrl}/Groupe`;

  constructor(private http: HttpClient) { }

  // Ajouter un groupe
  ajouterGroupe(groupe: Groupe): Observable<Groupe> {
    return this.http.post<Groupe>(`${this.apiUrl}/AjouterGroupe`, groupe);
  }

  // Obtenir tous les groupes
  obtenirTousLesGroupes(): Observable<Groupe[]> {
    return this.http.get<Groupe[]>(`${this.apiUrl}/ListGroupe`);
  }

  // Obtenir un groupe par ID
  obtenirGroupeParId(id: number): Observable<Groupe> {
    return this.http.get<Groupe>(`${this.apiUrl}/GroupeById/${id}`);
  }

  // Modifier un groupe
  modifierGroupe(id: number, groupe: Groupe): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/ModifierGroupe/${id}`, groupe);
  }

  // Supprimer un groupe
  supprimerGroupe(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/SupprimerGroupe/${id}`);
  }

  // Rechercher des groupes par nom
  rechercherGroupeParNom(nom: string): Observable<Groupe[]> {
    const params = new HttpParams().set('nom', nom);
    return this.http.get<Groupe[]>(`${this.apiUrl}/RechercherParNom`, { params });
  }
}