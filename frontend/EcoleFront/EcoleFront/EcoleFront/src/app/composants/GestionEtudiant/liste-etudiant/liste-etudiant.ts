import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../Services/auth.service';
import { EtudiantService } from '../../../Services/etudiant.service';

@Component({
  selector: 'app-liste-etudiant',
  templateUrl: './liste-etudiant.html',
  styleUrls: ['./liste-etudiant.css'],
  imports: [CommonModule, FormsModule, NgIf, NgFor,]
})
export class ListeEtudiantComponent implements OnInit {
  etudiants: any[] = [];
  filteredEtudiants: any[] = [];
  searchTerm: string = '';
  selectedFiliere: string = '';
  selectedNiveau: string = '';
  user: any = null;
  isLoading = true;
  errorMessage = '';

  // Options pour les filtres
  filieres = ['BTS Informatique de Gestion', 'BTS Comptabilité Finance', 'BTS Marketing Multi-Média'];
  niveaux = ['1ère année', '2ème année'];

  constructor(
    private etudiantService: EtudiantService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
    this.loadEtudiants();
  }

  loadEtudiants(): void {
    this.isLoading = true;
    this.etudiantService.getEtudiants().subscribe({
      next: (data: any[]) => {
        this.etudiants = data;
        this.filteredEtudiants = data;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des étudiants:', error);
        this.errorMessage = 'Erreur lors du chargement des étudiants';
        this.isLoading = false;
      }
    });
  }

  filterEtudiants(): void {
    this.filteredEtudiants = this.etudiants.filter(etudiant => {
      const matchesSearch = etudiant.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           etudiant.prenom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           etudiant.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesFiliere = !this.selectedFiliere || etudiant.filiere === this.selectedFiliere;
      const matchesNiveau = !this.selectedNiveau || etudiant.niveau === this.selectedNiveau;

      return matchesSearch && matchesFiliere && matchesNiveau;
    });
  }

  onSearchChange(): void {
    this.filterEtudiants();
  }

  onFiliereChange(): void {
    this.filterEtudiants();
  }

  onNiveauChange(): void {
    this.filterEtudiants();
  }

  editEtudiant(etudiant: any): void {
    this.router.navigate(['/modifier-etudiant', etudiant.id]);
  }

  deleteEtudiant(etudiant: any): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${etudiant.prenom} ${etudiant.nom} ?`)) {
      this.etudiantService.deleteEtudiant(etudiant.id).subscribe({
        next: () => {
          this.loadEtudiants();
        },
        error: (error: any) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  viewDetails(etudiant: any): void {
    this.router.navigate(['/details-etudiant', etudiant.id]);
  }

  addEtudiant(): void {
    this.router.navigate(['/ajouter-etudiant']);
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
  getTotalEtudiants(): number {
    return this.filteredEtudiants.length;
  }

  getEtudiantsByFiliere(filiere: string): number {
    return this.filteredEtudiants.filter(e => e.filiere === filiere).length;
  }

  getEtudiantsByNiveau(niveau: string): number {
    return this.filteredEtudiants.filter(e => e.niveau === niveau).length;
  }
}