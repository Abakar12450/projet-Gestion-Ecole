import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environnement } from '../environnement/environnement';
import { isPlatformBrowser } from '@angular/common';

export interface AuthResponse {
  id: string;
  email: string;
  nom: string;
  prenom: string;
  role: string;
  logoFilePath: string | null;
  dateInscription: string;
  success?: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environnement.apiUrl}/auth`;
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  private userProfileSubject = new BehaviorSubject<AuthResponse | null>(null);

  isLoggedIn$ = this.isLoggedInSubject.asObservable();
  userProfile$ = this.userProfileSubject.asObservable();

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: any
  ) {
    this.checkAuthStatus();
  }

  // Méthode pour accéder à localStorage de manière sécurisée
  private getLocalStorage(): Storage | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage;
    }
    return null;
  }

  // Méthode de connexion qui retourne un Observable
  login(credentials: { email: string; motDePasse: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: AuthResponse) => {
        this.setUserData(response);
        this.isLoggedInSubject.next(true);
        this.userProfileSubject.next(response);
      }),
      catchError(error => {
        console.error('Erreur de connexion:', error);
        throw error;
      })
    );
  }

  // Méthode d'inscription qui retourne un Observable
  register(userData: {
    email: string;
    motDePasse: string;
    nom: string;
    prenom: string;
    role: string;
    experience?: string;
    adresse?: string;
    specialite?: string;
    file?: File;
  }): Observable<AuthResponse> {
    const formData = new FormData();
    formData.append('Email', userData.email);
    formData.append('MotDePasse', userData.motDePasse);
    formData.append('Nom', userData.nom);
    formData.append('Prenom', userData.prenom);
    formData.append('Role', userData.role);
    
    if (userData.experience) {
      formData.append('Experience', userData.experience);
    }
    if (userData.adresse) {
      formData.append('Adresse', userData.adresse);
    }
    if (userData.specialite) {
      formData.append('Specialite', userData.specialite);
    }
    
    if (userData.file) {
      formData.append('File', userData.file);
    }

    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, formData).pipe(
      tap((response: AuthResponse) => {
        this.setUserData(response);
        this.isLoggedInSubject.next(true);
        this.userProfileSubject.next(response);
      }),
      catchError(error => {
        console.error('Erreur d\'inscription:', error);
        throw error;
      })
    );
  }

  // Méthode de déconnexion qui retourne un Observable
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => {
        this.clearLocalStorage();
        this.isLoggedInSubject.next(false);
        this.userProfileSubject.next(null);
      }),
      catchError(error => {
        console.error('Erreur lors de la déconnexion:', error);
        this.clearLocalStorage();
        this.isLoggedInSubject.next(false);
        this.userProfileSubject.next(null);
        throw error;
      })
    );
  }

  // Méthode pour récupérer l'utilisateur courant
  getCurrentUser(): Observable<AuthResponse> {
    return this.http.get<AuthResponse>(`${this.apiUrl}/me`).pipe(
      tap((user: AuthResponse) => {
        this.setUserData(user);
        this.userProfileSubject.next(user);
        this.isLoggedInSubject.next(true);
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        // Ne pas déconnecter immédiatement en cas d'erreur
        // Lancer l'erreur pour que l'intercepteur puisse la gérer
        throw error;
      })
    );
  }

  // Vérifier le statut d'authentification au démarrage
  checkAuthStatus(): void {
    const storage = this.getLocalStorage();
    if (storage) {
      const user = storage.getItem('user');
      if (user) {
        try {
          const userData: AuthResponse = JSON.parse(user);
          this.isLoggedInSubject.next(true);
          this.userProfileSubject.next(userData);
          
          // Rafraîchir les données utilisateur depuis le serveur en arrière-plan
          // sans affecter l'état de connexion en cas d'erreur
          this.refreshUserData();
        } catch (e) {
          console.error('Erreur lors du parsing des données utilisateur:', e);
          this.clearLocalStorage();
        }
      } else {
        // Pas d'utilisateur en localStorage, s'assurer d'être déconnecté
        this.isLoggedInSubject.next(false);
        this.userProfileSubject.next(null);
      }
    }
  }

  // Nouvelle méthode pour rafraîchir les données utilisateur
  private refreshUserData(): void {
    this.getCurrentUser().subscribe({
      next: (user: AuthResponse) => {
        console.log('Données utilisateur rafraîchies avec succès');
      },
      error: (error) => {
        console.warn('Impossible de rafraîchir les données utilisateur, utilisation des données locales', error);
        // Ne pas déconnecter l'utilisateur, continuer avec les données locales
      }
    });
  }

  // Méthode utilitaire pour sauvegarder les données utilisateur
  private setUserData(user: AuthResponse): void {
    const storage = this.getLocalStorage();
    if (storage) {
      storage.setItem('user', JSON.stringify(user));
    }
  }

  // Getter pour l'état de connexion actuel
  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  // Getter pour l'utilisateur actuel
  get currentUserValue(): AuthResponse | null {
    return this.userProfileSubject.value;
  }

  // Méthode pour vérifier si l'utilisateur a un rôle spécifique
  hasRole(role: string): boolean {
    const user = this.currentUserValue;
    return user?.role === role;
  }

  // Méthode utilitaire pour vider le localStorage
  private clearLocalStorage(): void {
    const storage = this.getLocalStorage();
    if (storage) {
      storage.removeItem('user');
    }
  }

  // Méthode pour forcer la déconnexion (en cas d'erreur d'authentification)
  forceLogout(): void {
    this.clearLocalStorage();
    this.isLoggedInSubject.next(false);
    this.userProfileSubject.next(null);
  }
}