import { Component, OnInit } from '@angular/core';
import { Groupe } from '../../../Models/Groupe';
import { GroupeService } from '../../../Services/Groupe.Service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-liste-groupe',
   imports: [FormsModule, NgIf, NgFor, ReactiveFormsModule, HttpClientModule ],
  templateUrl: './liste-groupe.html',  // Nom corrigé
  styleUrls: ['./liste-groupe.css']    // Nom corrigé
})
export class ListeGroupeComponent implements OnInit {
  groupes: Groupe[] = [];
  nouveauGroupe: Groupe = {
    id: 0,
    nom: '',
    capacite: 0,
    formationId: 0,
    formationNom: ''
  };
  
  groupeModifie: Groupe | null = null;
  searchTerm: string = '';
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private groupeService: GroupeService) {}

  ngOnInit(): void {
    this.chargerTousLesGroupes();
  }

  chargerTousLesGroupes(): void {
    this.loading = true;
    this.groupeService.obtenirTousLesGroupes().subscribe({
      next: (data) => {
        this.groupes = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des groupes';
        this.loading = false;
        console.error('Erreur:', error);
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  onSubmit(): void {
    if (this.nouveauGroupe.nom && this.nouveauGroupe.capacite > 0 && this.nouveauGroupe.formationId > 0) {
      this.loading = true;
      this.groupeService.ajouterGroupe(this.nouveauGroupe).subscribe({
        next: (groupe) => {
          this.groupes.push(groupe);
          this.nouveauGroupe = { id: 0, nom: '', capacite: 0, formationId: 0, formationNom: '' };
          this.loading = false;
          this.successMessage = 'Groupe ajouté avec succès';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Erreur lors de l\'ajout du groupe';
          this.loading = false;
          console.error('Erreur:', error);
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  rechercherGroupes(): void {
    if (this.searchTerm.trim()) {
      this.loading = true;
      this.groupeService.rechercherGroupeParNom(this.searchTerm).subscribe({
        next: (data) => {
          this.groupes = data;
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
      this.chargerTousLesGroupes();
    }
  }

  ouvrirModification(groupe: Groupe): void {
    this.groupeModifie = { ...groupe };
  }

  annulerModification(): void {
    this.groupeModifie = null;
  }

  soumettreModification(): void {
    if (this.groupeModifie) {
      this.loading = true;
      this.groupeService.modifierGroupe(this.groupeModifie.id, this.groupeModifie).subscribe({
        next: () => {
          const index = this.groupes.findIndex(g => g.id === this.groupeModifie!.id);
          if (index !== -1) {
            this.groupes[index] = { ...this.groupeModifie! };
          }
          this.groupeModifie = null;
          this.loading = false;
          this.successMessage = 'Groupe modifié avec succès';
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

  supprimerGroupe(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce groupe ?')) {
      this.groupeService.supprimerGroupe(id).subscribe({
        next: () => {
          this.groupes = this.groupes.filter(g => g.id !== id);
          this.successMessage = 'Groupe supprimé avec succès';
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
}