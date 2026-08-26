import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRole = route.data['role'];
    const user = this.authService.currentUserValue;
    
    if (!user) {
      this.router.navigate(['/authentifica']);
      return false;
    }

    if (user.role === expectedRole) {
      return true;
    } else {
      // Redirection vers le dashboard approprié selon le rôle
      this.redirectToUserDashboard(user.role);
      return false;
    }
  }

  private redirectToUserDashboard(role: string): void {
    switch(role) {
      case 'admin':
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'professeur':
        this.router.navigate(['/professeur/dashboard']);
        break;
      case 'etudiant':
        this.router.navigate(['/etudiant/dashboard']);
        break;
      case 'secretaire':
        this.router.navigate(['/secretaire/dashboard']);
        break;
      default:
        this.router.navigate(['/accueil']);
    }
  }
}