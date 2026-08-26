import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../Services/auth.service';

import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfesseurService } from '../../../Services/professeur.service';

@Component({
  selector: 'app-liste-professeur',
  templateUrl: './liste-professeur.html',
  styleUrls: ['./liste-professeur.css'],
   imports: [NgIf, CommonModule, FormsModule, RouterModule],
})
export class ListeProfesseurComponent implements OnInit {
getInitials(arg0: string) {
throw new Error('Method not implemented.');
}
  professeurs: any[] = [];
  filteredProfesseurs: any[] = [];
  searchTerm: string = '';
  selectedMatiere: string = '';
  selectedStatut: string = '';
  currentUser: any = null;
  isLoading = true;
  errorMessage = '';

  // Options pour les filtres
  matieres = ['Informatique', 'Mathématiques', 'Comptabilité', 'Marketing', 'Finance', 'Réseaux'];
  statuts = ['Permanent', 'Vacataire', 'Contractuel'];

  constructor(
    private professeurService: ProfesseurService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.currentUserValue;
    this.loadProfesseurs();
  }

  loadProfesseurs(): void {
    this.isLoading = true;
    this.professeurService.getProfesseurs().subscribe({
      next: (data: any[]) => {
        this.professeurs = data;
        this.filteredProfesseurs = data;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des professeurs:', error);
        this.errorMessage = 'Erreur lors du chargement des professeurs';
        this.isLoading = false;
      }
    });
  }

  filterProfesseurs(): void {
    this.filteredProfesseurs = this.professeurs.filter(professeur => {
      const matchesSearch = professeur.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           professeur.prenom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           professeur.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesMatiere = !this.selectedMatiere || 
                           professeur.matieresEnseignees?.includes(this.selectedMatiere);
      const matchesStatut = !this.selectedStatut || professeur.statut === this.selectedStatut;

      return matchesSearch && matchesMatiere && matchesStatut;
    });
  }

  onSearchChange(): void {
    this.filterProfesseurs();
  }

  onMatiereChange(): void {
    this.filterProfesseurs();
  }

  onStatutChange(): void {
    this.filterProfesseurs();
  }

  editProfesseur(professeur: any): void {
    this.router.navigate(['/modifier-professeur', professeur.id]);
  }

  deleteProfesseur(professeur: any): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${professeur.prenom} ${professeur.nom} ?`)) {
      this.professeurService.deleteProfesseur(professeur.id).subscribe({
        next: () => {
          this.loadProfesseurs();
        },
        error: (error: any) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  viewDetails(professeur: any): void {
    this.router.navigate(['/details-professeur', professeur.id]);
  }

  addProfesseur(): void {
    this.router.navigate(['/ajouter-professeur']);
  }

  assignMatiere(professeur: any): void {
    this.router.navigate(['/assigner-matiere', professeur.id]);
  }

  viewEmploiDuTemps(professeur: any): void {
    this.router.navigate(['/emploi-du-temps', professeur.id]);
  }

  exportToExcel(): void {
    // Implémentez l'export Excel ici
    console.log('Export to Excel functionality');
  }

  exportToPDF(): void {
    // Implémentez l'export PDF ici
    console.log('Export to PDF functionality');
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/accueil']);
      },
      error: (error: any) => {
        console.error('Erreur lors de la déconnexion:', error);
      }
    });
  }

  // Méthodes pour les statistiques
  getTotalProfesseurs(): number {
    return this.filteredProfesseurs.length;
  }

  getProfesseursByStatut(statut: string): number {
    return this.filteredProfesseurs.filter(p => p.statut === statut).length;
  }

  getProfesseursByMatiere(matiere: string): number {
    return this.filteredProfesseurs.filter(p => 
      p.matieresEnseignees?.includes(matiere)
    ).length;
  }
}