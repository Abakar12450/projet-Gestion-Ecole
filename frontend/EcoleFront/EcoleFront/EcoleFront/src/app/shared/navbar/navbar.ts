import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthResponse, AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  // Propriétés pour gérer l'état des menus
  isMenuOpen = false;
  adminDropdownOpen = false;
  planningDropdownOpen = false;
  userDropdownOpen = false;

  // Propriétés pour les sous-menus de formation
  btpDropdownOpen = false;
  btsDropdownOpen = false;
  licenceDropdownOpen = false;
  masterDropdownOpen = false;

  // Nouvelles propriétés pour les sous-menus de Business School
  licenceSubDropdownOpen = false;
  masterSubDropdownOpen = false;

  // Nouvelles propriétés pour les sous-menus PolyTechnique
  licenceBtpDropdownOpen = false;
  masterBtpDropdownOpen = false;

  // Propriétés pour l'authentification
  isLoggedIn = false;
  currentUser: AuthResponse | null = null;
  private authSubscription!: Subscription;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // S'abonner aux changements d'état d'authentification
    this.authSubscription = this.authService.isLoggedIn$.subscribe((loggedIn: boolean) => {
      this.isLoggedIn = loggedIn;
      if (loggedIn) {
        this.currentUser = this.authService.currentUserValue;
      } else {
        this.currentUser = null;
      }
    });

    // Initialiser l'état actuel
    this.isLoggedIn = this.authService.isLoggedIn;
    this.currentUser = this.authService.currentUserValue;
  }

  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  // Méthode pour la déconnexion
  logout(): void {
    this.authService.logout().subscribe({
      next: (response: any) => {
        this.closeAllDropdowns();
        this.isMenuOpen = false;
      },
      error: (error: any) => {
        console.error('Erreur lors de la déconnexion:', error);
      }
    });
  }

  // Méthode pour toggle le dropdown utilisateur (survol)
  toggleUserDropdownHover(open: boolean) {
    this.userDropdownOpen = open;
  }

  // Méthode pour toggle le menu mobile
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    // Fermer tous les dropdowns quand le menu mobile est fermé
    if (!this.isMenuOpen) {
      this.closeAllDropdowns();
    }
  }

  // Méthode pour toggle le dropdown Administration (click)
  toggleAdminDropdown() {
    this.adminDropdownOpen = !this.adminDropdownOpen;
    // Fermer les autres dropdowns si on ouvre celui-ci
    if (this.adminDropdownOpen) {
      this.planningDropdownOpen = false;
      this.userDropdownOpen = false;
    } else {
      // Si on ferme le menu admin, fermer aussi tous les sous-menus
      this.closeAllSubMenus();
    }
  }

  // Méthode pour toggle le dropdown Administration (survol)
  toggleAdminDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.adminDropdownOpen = open;
      if (!open) {
        // Fermer tous les sous-menus quand on quitte le menu principal
        this.closeAllSubMenus();
      }
    }
  }

  // Méthode pour toggle le dropdown Planning
  togglePlanningDropdown() {
    this.planningDropdownOpen = !this.planningDropdownOpen;
    // Fermer les autres dropdowns si on ouvre celui-ci
    if (this.planningDropdownOpen) {
      this.adminDropdownOpen = false;
      this.userDropdownOpen = false;
      this.closeAllSubMenus();
    }
  }

  // Méthode pour toggle le dropdown Planning (survol)
  togglePlanningDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.planningDropdownOpen = open;
    }
  }

  // Méthodes pour les sous-menus de formation (click)
  toggleBtpDropdown() {
    this.btpDropdownOpen = !this.btpDropdownOpen;
    // Fermer les autres sous-menus si on ouvre celui-ci
    if (this.btpDropdownOpen) {
      this.btsDropdownOpen = false;
      this.licenceDropdownOpen = false;
      this.masterDropdownOpen = false;
      // Fermer aussi les sous-menus de Business School
      this.licenceSubDropdownOpen = false;
      this.masterSubDropdownOpen = false;
    }
  }

  toggleBtsDropdown() {
    this.btsDropdownOpen = !this.btsDropdownOpen;
    // Fermer les autres sous-menus si on ouvre celui-ci
    if (this.btsDropdownOpen) {
      this.btpDropdownOpen = false;
      this.licenceDropdownOpen = false;
      this.masterDropdownOpen = false;
      // Fermer aussi les sous-menus de Business School
      this.licenceSubDropdownOpen = false;
      this.masterSubDropdownOpen = false;
    }
  }

  toggleLicenceDropdown() {
    this.licenceDropdownOpen = !this.licenceDropdownOpen;
    // Fermer les autres sous-menus si on ouvre celui-ci
    if (this.licenceDropdownOpen) {
      this.btpDropdownOpen = false;
      this.btsDropdownOpen = false;
      this.masterDropdownOpen = false;
      // Fermer aussi les sous-menus de Business School
      this.licenceSubDropdownOpen = false;
      this.masterSubDropdownOpen = false;
    }
  }

  toggleMasterDropdown() {
    this.masterDropdownOpen = !this.masterDropdownOpen;
    // Fermer les autres sous-menus si on ouvre celui-ci
    if (this.masterDropdownOpen) {
      this.btpDropdownOpen = false;
      this.btsDropdownOpen = false;
      this.licenceDropdownOpen = false;
      // Fermer aussi les sous-menus de Business School
      this.licenceSubDropdownOpen = false;
      this.masterSubDropdownOpen = false;
    }
  }

  // Nouvelles méthodes pour les sous-menus de Business School (click)
  toggleLicenceSubDropdown() {
    this.licenceSubDropdownOpen = !this.licenceSubDropdownOpen;
    // Fermer l'autre sous-menu si on ouvre celui-ci
    if (this.licenceSubDropdownOpen) {
      this.masterSubDropdownOpen = false;
    }
  }

  toggleMasterSubDropdown() {
    this.masterSubDropdownOpen = !this.masterSubDropdownOpen;
    // Fermer l'autre sous-menu si on ouvre celui-ci
    if (this.masterSubDropdownOpen) {
      this.licenceSubDropdownOpen = false;
    }
  }

  // Nouvelles méthodes pour les sous-menus PolyTechnique (click)
  toggleLicenceBtpDropdown() {
    this.licenceBtpDropdownOpen = !this.licenceBtpDropdownOpen;
    // Fermer l'autre sous-menu si on ouvre celui-ci
    if (this.licenceBtpDropdownOpen) {
      this.masterBtpDropdownOpen = false;
    }
  }

  toggleMasterBtpDropdown() {
    this.masterBtpDropdownOpen = !this.masterBtpDropdownOpen;
    // Fermer l'autre sous-menu si on ouvre celui-ci
    if (this.masterBtpDropdownOpen) {
      this.licenceBtpDropdownOpen = false;
    }
  }

  // Méthodes pour les sous-menus de formation (survol)
  toggleBtpDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.btpDropdownOpen = open;
      // Fermer les autres sous-menus si on ouvre celui-ci
      if (open) {
        this.btsDropdownOpen = false;
        this.licenceDropdownOpen = false;
        this.masterDropdownOpen = false;
        // Fermer aussi les sous-menus de Business School
        this.licenceSubDropdownOpen = false;
        this.masterSubDropdownOpen = false;
      }
    }
  }

  toggleBtsDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.btsDropdownOpen = open;
      // Fermer les autres sous-menus si on ouvre celui-ci
      if (open) {
        this.btpDropdownOpen = false;
        this.licenceDropdownOpen = false;
        this.masterDropdownOpen = false;
        // Fermer aussi les sous-menus de Business School
        this.licenceSubDropdownOpen = false;
        this.masterSubDropdownOpen = false;
      }
    }
  }

  toggleLicenceDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.licenceDropdownOpen = open;
      // Fermer les autres sous-menus si on ouvre celui-ci
      if (open) {
        this.btpDropdownOpen = false;
        this.btsDropdownOpen = false;
        this.masterDropdownOpen = false;
        // Fermer aussi les sous-menus de Business School
        this.licenceSubDropdownOpen = false;
        this.masterSubDropdownOpen = false;
      }
    }
  }

  toggleMasterDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.masterDropdownOpen = open;
      // Fermer les autres sous-menus si on ouvre celui-ci
      if (open) {
        this.btpDropdownOpen = false;
        this.btsDropdownOpen = false;
        this.licenceDropdownOpen = false;
        // Fermer aussi les sous-menus de Business School
        this.licenceSubDropdownOpen = false;
        this.masterSubDropdownOpen = false;
      }
    }
  }

  // Nouvelles méthodes pour les sous-menus de Business School (survol)
  toggleLicenceSubDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.licenceSubDropdownOpen = open;
      // Fermer l'autre sous-menu si on ouvre celui-ci
      if (open) {
        this.masterSubDropdownOpen = false;
      }
    }
  }

  toggleMasterSubDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.masterSubDropdownOpen = open;
      // Fermer l'autre sous-menu si on ouvre celui-ci
      if (open) {
        this.licenceSubDropdownOpen = false;
      }
    }
  }

  // Nouvelles méthodes pour les sous-menus PolyTechnique (survol)
  toggleLicenceBtpDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.licenceBtpDropdownOpen = open;
      // Fermer l'autre sous-menu si on ouvre celui-ci
      if (open) {
        this.masterBtpDropdownOpen = false;
      }
    }
  }

  toggleMasterBtpDropdownHover(open: boolean) {
    if (window.innerWidth > 900) {
      this.masterBtpDropdownOpen = open;
      // Fermer l'autre sous-menu si on ouvre celui-ci
      if (open) {
        this.licenceBtpDropdownOpen = false;
      }
    }
  }

  // Méthode utilitaire pour fermer tous les sous-menus
  private closeAllSubMenus() {
    this.btpDropdownOpen = false;
    this.btsDropdownOpen = false;
    this.licenceDropdownOpen = false;
    this.masterDropdownOpen = false;
    // Fermer aussi les sous-menus de Business School
    this.licenceSubDropdownOpen = false;
    this.masterSubDropdownOpen = false;
    // Fermer aussi les sous-menus PolyTechnique
    this.licenceBtpDropdownOpen = false;
    this.masterBtpDropdownOpen = false;
  }

  // CORRECTION : Méthode rendue publique pour être utilisée dans le template
  closeAllDropdowns() {
    this.adminDropdownOpen = false;
    this.planningDropdownOpen = false;
    this.userDropdownOpen = false;
    this.closeAllSubMenus();
  }

  // Fermer les menus en cliquant à l'extérieur
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    
    // Si on clique en dehors d'un dropdown, fermer tous les dropdowns
    if (!target.closest('.dropdown')) {
      this.closeAllDropdowns();
    }
    
    // Si on clique en dehors du menu mobile, le fermer
    if (!target.closest('.nav-menu') && !target.closest('.nav-logo') && this.isMenuOpen) {
      this.isMenuOpen = false;
      this.closeAllDropdowns();
    }
  }

  // Ajoutez cette méthode pour gérer le clic sur le dropdown utilisateur
  toggleUserDropdown() {
    this.userDropdownOpen = !this.userDropdownOpen;
    // Fermer les autres dropdowns si on ouvre celui-ci
    if (this.userDropdownOpen) {
      this.adminDropdownOpen = false;
      this.planningDropdownOpen = false;
      this.closeAllSubMenus();
    }
  }

  // Gestion du survol pour les écrans larges
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    // Sur mobile, désactiver le comportement de survol
    if (window.innerWidth <= 900) {
      this.closeAllDropdowns();
    }
  }
}