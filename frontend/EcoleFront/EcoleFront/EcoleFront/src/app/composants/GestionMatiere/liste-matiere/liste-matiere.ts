import { Component, OnInit } from '@angular/core';

import { Matiere } from '../../../Models/Matiere';
import { MatiereService } from '../../../Services/Matiere.Service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-liste-matiere',
   imports: [FormsModule, NgIf, NgFor, ReactiveFormsModule, HttpClientModule],
  templateUrl: './liste-matiere.html',  // Nom corrigé
  styleUrls: ['./liste-matiere.css']    // Nom corrigé
})
export class ListeMatiereComponent implements OnInit {
  matieres: Matiere[] = [];
  nouvelleMatiere: Matiere = {
    id: 0,
    nom: '',
    description: '',
    chargeHoraire: 0,
    specialiteId: 0,
    specialiteNom: ''
  };
  
  matiereModifiee: Matiere | null = null;
  searchTerm: string = '';
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private matiereService: MatiereService) {}

  ngOnInit(): void {
    this.chargerToutesMatieres();
  }

  chargerToutesMatieres(): void {
    this.loading = true;
    this.matiereService.obtenirToutesLesMatieres().subscribe({
      next: (data) => {
        this.matieres = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des matières';
        this.loading = false;
        console.error('Erreur:', error);
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  onSubmit(): void {
    if (this.nouvelleMatiere.nom && this.nouvelleMatiere.chargeHoraire > 0 && this.nouvelleMatiere.specialiteId > 0) {
      this.loading = true;
      this.matiereService.ajouterMatiere(this.nouvelleMatiere).subscribe({
        next: (matiere) => {
          this.matieres.push(matiere);
          this.nouvelleMatiere = { id: 0, nom: '', description: '', chargeHoraire: 0, specialiteId: 0, specialiteNom: '' };
          this.loading = false;
          this.successMessage = 'Matière ajoutée avec succès';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Erreur lors de l\'ajout de la matière';
          this.loading = false;
          console.error('Erreur:', error);
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  rechercherMatieres(): void {
    if (this.searchTerm.trim()) {
      this.loading = true;
      this.matiereService.rechercherParNom(this.searchTerm).subscribe({
        next: (data) => {
          this.matieres = data;
          this.loading = false;
        },
        error: (error) => {
          this.errorMessage = 'Erreur lors de la recherche';
          this.loading = false;
          console.error('Erreur:', error);
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    } else {
      this.chargerToutesMatieres();
    }
  }

  ouvrirModification(matiere: Matiere): void {
    this.matiereModifiee = { ...matiere };
  }

  annulerModification(): void {
    this.matiereModifiee = null;
  }

  soumettreModification(): void {
    if (this.matiereModifiee) {
      this.loading = true;
      this.matiereService.modifierMatiere(this.matiereModifiee.id, this.matiereModifiee).subscribe({
        next: () => {
          const index = this.matieres.findIndex(m => m.id === this.matiereModifiee!.id);
          if (index !== -1) {
            this.matieres[index] = { ...this.matiereModifiee! };
          }
          this.matiereModifiee = null;
          this.loading = false;
          this.successMessage = 'Matière modifiée avec succès';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Erreur lors de la modification';
          this.loading = false;
          console.error('Erreur:', error);
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  supprimerMatiere(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette matière ?')) {
      this.matiereService.supprimerMatiere(id).subscribe({
        next: () => {
          this.matieres = this.matieres.filter(m => m.id !== id);
          this.successMessage = 'Matière supprimée avec succès';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Erreur lors de la suppression';
          console.error('Erreur:', error);
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }
  IsAdmmin() {}
}