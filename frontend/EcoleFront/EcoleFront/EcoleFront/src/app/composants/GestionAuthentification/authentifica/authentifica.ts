import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../Services/auth.service';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-authentifica',
  templateUrl: './authentifica.html',
  imports: [NgIf, CommonModule, ReactiveFormsModule, RouterModule],
  styleUrls: ['./authentifica.css']
})
export class AuthentificaComponent implements OnInit {
  authForm: FormGroup;
  isLoginMode = true;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
      prenom: [''],
      nom: [''],
      confirmPassword: ['']
    });
  }

  ngOnInit(): void {
    // Vérifier si l'utilisateur est déjà connecté
    if (this.authService.isLoggedIn) {
      this.router.navigate(['/accueil']);
    }

    this.authService.isLoggedIn$.subscribe((isLoggedIn: boolean) => {
      if (isLoggedIn) {
        this.router.navigate(['/accueil']);
      }
    });
  }

  switchMode(): void {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
    this.successMessage = '';
    this.authForm.reset();

    if (!this.isLoginMode) {
      this.authForm.get('prenom')?.setValidators([Validators.required]);
      this.authForm.get('nom')?.setValidators([Validators.required]);
      this.authForm.get('confirmPassword')?.setValidators([Validators.required]);
    } else {
      this.authForm.get('prenom')?.clearValidators();
      this.authForm.get('nom')?.clearValidators();
      this.authForm.get('confirmPassword')?.clearValidators();
    }

    this.authForm.get('prenom')?.updateValueAndValidity();
    this.authForm.get('nom')?.updateValueAndValidity();
    this.authForm.get('confirmPassword')?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (this.authForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isLoginMode) {
      const loginData = {
        email: this.authForm.value.email,
        motDePasse: this.authForm.value.motDePasse
      };

      this.authService.login(loginData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          this.successMessage = 'Connexion réussie !';
          // Redirection vers accueil après 2 secondes
          setTimeout(() => {
            this.router.navigate(['/accueil']);
          }, 2000);
        },
        error: (error: any) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Erreur de connexion';
        }
      });
    } else {
      if (this.authForm.value.motDePasse !== this.authForm.value.confirmPassword) {
        this.errorMessage = 'Les mots de passe ne correspondent pas';
        this.isLoading = false;
        return;
      }

      const registerData = {
        email: this.authForm.value.email,
        motDePasse: this.authForm.value.motDePasse,
        prenom: this.authForm.value.prenom,
        nom: this.authForm.value.nom,
        role: 'User' // Rôle par défaut
      };

      this.authService.register(registerData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          this.successMessage = 'Inscription réussie ! Vous êtes maintenant connecté.';
          // Redirection vers accueil après 2 secondes
          setTimeout(() => {
            this.router.navigate(['/accueil']);
          }, 2000);
        },
        error: (error: any) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Erreur d\'inscription';
        }
      });
    }
  }

  // Supprimer la méthode logout() car elle n'est plus nécessaire ici
  // Elle est maintenant gérée dans le composant navbar

  get currentUserValue(): any {
    return this.authService.currentUserValue;
  }
}