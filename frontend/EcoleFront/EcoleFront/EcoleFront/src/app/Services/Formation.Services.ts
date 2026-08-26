import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environnement } from '../environnement/environnement';
import { Formation } from '../Models/Formation';

@Injectable({
  providedIn: 'root'
})
export class FormationService {
  private apiUrl = `${environnement.apiUrl}/Formation`;

  constructor(private http: HttpClient) { }

  // ... autres méthodes existantes ...

  // === BTS - Filères spécifiques ===
  obtenirBTSInformatiqueGestion(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BTS/InformatiqueGestion`);
  }

  obtenirBTSComptabiliteFinance(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/ComptabiliteFinance`);
  }

  obtenirBTSMarketingMultiMedia(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BTS/MarketingMultiMedia`);
  }

  // === Polytechnique - Licences ===
  obtenirLicenceGenieLogiciel(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/Polytechnique/Licence/GenieLogiciel`);
  }

  obtenirLicenceReseauxSystemes(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/Polytechnique/Licence/ReseauxSystemes`);
  }

  obtenirLicenceBusinessIntelligence(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/Polytechnique/Licence/BusinessIntelligence`);
  }

  // === Polytechnique - Masters ===
  obtenirMasterBigData(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/Polytechnique/Master/BigData`);
  }

  obtenirMasterGenieLogiciel(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/Polytechnique/Master/GenieLogiciel`);
  }

  obtenirMasterSecuriteSystemes(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/Polytechnique/Master/SecuriteSystemes`);
  }

  // === Business School - Licences ===
  obtenirLicenceComptabilite(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BusinessSchool/Licence/Comptabilite`);
  }

  obtenirLicenceMarketing(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BusinessSchool/Licence/Marketing`);
  }

  obtenirLicenceFinance(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BusinessSchool/Licence/Finance`);
  }

  // === Business School - Masters ===
  obtenirMasterComptabilite(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BusinessSchool/Master/Comptabilite`);
  }

  obtenirMasterMarketingDigital(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BusinessSchool/Master/MarketingDigital`);
  }

  obtenirMasterManagementProjets(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/BusinessSchool/Master/ManagementProjets`);
  }
}