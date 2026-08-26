import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Utilisateur } from '../Models/Utilisateur';
import { environnement } from '../environnement/environnement';

@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {

  private url = environnement.apiUrl + '/Utilisateurs';

  constructor(private http: HttpClient) { }

  /**
   * Crée un objet FormData à partir des données de l'utilisateur.
   * Cette méthode est réutilisable pour l'ajout et la modification.
   */
  private createFormData(utilisateur: Utilisateur): FormData {
    const formData = new FormData();
    
    // Ajout des propriétés obligatoires
    formData.append('Nom', utilisateur.nom);
    formData.append('Prenom', utilisateur.prenom);
    formData.append('DateInscription', utilisateur.dateInscription.toISOString());
    formData.append('Adresse', utilisateur.adresse);
    formData.append('Specialite', utilisateur.specialite);
    
    // Ajout des propriétés optionnelles, seulement si elles existent
    if (utilisateur.id) formData.append('Id', utilisateur.id);
    if (utilisateur.email) formData.append('Email', utilisateur.email);
    if (utilisateur.experience) formData.append('Experience', utilisateur.experience);
    if (utilisateur.fileName) formData.append('FileName', utilisateur.fileName);
    if (utilisateur.logoFilePath) formData.append('LogoFilePath', utilisateur.logoFilePath);
    if (utilisateur.file) formData.append('File', utilisateur.file);
    
    return formData;
  }

  // POST: api/Utilisateurs/AjouterUtilisateur
  ajouterUtilisateur(utilisateur: Utilisateur): Observable<any> {
    const formData = this.createFormData(utilisateur);
    return this.http.post(`${this.url}/AjouterUtilisateur`, formData);
  }

  // GET: api/Utilisateurs/ListUtilisateur
  obtenirTousLesUtilisateurs(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(`${this.url}/ListUtilisateur`);
  }

  // GET: api/Utilisateurs/UtilisateurById/{id}
  obtenirUtilisateurParId(id: string): Observable<Utilisateur> {
    return this.http.get<Utilisateur>(`${this.url}/UtilisateurById/${id}`);
  }

  // PUT: api/Utilisateurs/ModifierUtilisateur/{id}
  modifierUtilisateur(id: string, utilisateur: Utilisateur): Observable<any> {
    const formData = this.createFormData(utilisateur);
    return this.http.put(`${this.url}/ModifierUtilisateur/${id}`, formData);
  }

  // DELETE: api/Utilisateurs/SupprimerUtilisateur/{id}
  supprimerUtilisateur(id: string): Observable<any> {
    return this.http.delete(`${this.url}/SupprimerUtilisateur/${id}`);
  }

  // GET: api/Utilisateurs/RechercherParNom?nom=Dupont
  rechercherUtilisateurParNom(nom: string): Observable<Utilisateur[]> {
    const params = new HttpParams().set('nom', nom);
    return this.http.get<Utilisateur[]>(`${this.url}/RechercherParNom`, { params });
  }

  // Méthode utilitaire pour construire l'URL complète de l'image
  getImageUrl(fileName: string): string {
    return `${environnement.apiUrl}/images/logo/${fileName}`;
  }
}

