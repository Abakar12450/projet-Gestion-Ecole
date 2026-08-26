import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { EmploiTemps } from '../../../Models/EmploiTemps';
import { EmploiTempsService } from '../../../Services/EmploiTemps.Service';

@Component({
  selector: 'app-emploi-temps',
  templateUrl: './emploi-temps.html',
  styleUrls: ['./emploi-temps.css'],
  imports: [FormsModule, NgIf, NgFor, HttpClientModule]
})
export class EmploiTempsComponent implements OnInit {
  emploisTemps: EmploiTemps[] = [];
  selectedEmploi: Partial<EmploiTemps> = {
    jour: '',
    heureDebut: '',
    heureFin: '',
    utilisateurId: undefined,
    matiereId: undefined,
    groupeId: undefined
  };
  isEditing: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  // Options pour les jours de la semaine
  joursSemaine: string[] = [
    'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'
  ];

  constructor(private emploiTempsService: EmploiTempsService) {}

  ngOnInit(): void {
    this.loadEmploisTemps();
  }

  // Charger tous les emplois du temps
  loadEmploisTemps(): void {
    this.isLoading = true;
    this.emploiTempsService.getEmploiTemps().subscribe(
      (data) => {
        this.emploisTemps = data;
        this.errorMessage = '';
        this.isLoading = false;
      },
      (error) => {
        this.errorMessage = 'Erreur lors du chargement des données: ' + error.message;
        this.isLoading = false;
        console.error('Erreur API:', error);
      }
    );
  }

  // Créer un nouvel emploi du temps
  createEmploiTemps(): void {
    // S'assurer que l'objet n'a pas d'id pour la création
    const { id, ...emploiSansId } = this.selectedEmploi;
    
    this.emploiTempsService.createEmploiTemps(emploiSansId as EmploiTemps).subscribe(
      (data) => {
        this.emploisTemps.push(data);
        this.resetForm();
        this.successMessage = 'Emploi du temps créé avec succès!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      (error) => {
        this.errorMessage = 'Erreur lors de la création: ' + error.message;
      }
    );
  }

  // Pré-remplir le formulaire pour modification
  editEmploiTemps(emploi: EmploiTemps): void {
    this.selectedEmploi = { ...emploi };
    this.isEditing = true;
  }

  // Mettre à jour un emploi du temps
  updateEmploiTemps(): void {
    if (!this.selectedEmploi.id) return;
    
    this.emploiTempsService.updateEmploiTemps(this.selectedEmploi.id, this.selectedEmploi as EmploiTemps).subscribe(
      () => {
        const index = this.emploisTemps.findIndex(e => e.id === this.selectedEmploi.id);
        if (index !== -1) {
          this.emploisTemps[index] = { ...this.selectedEmploi as EmploiTemps };
        }
        this.resetForm();
        this.successMessage = 'Emploi du temps modifié avec succès!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      (error) => {
        this.errorMessage = 'Erreur lors de la modification: ' + error.message;
      }
    );
  }

  // Supprimer un emploi du temps
  deleteEmploiTemps(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet emploi du temps?')) {
      this.emploiTempsService.deleteEmploiTemps(id).subscribe(
        () => {
          this.emploisTemps = this.emploisTemps.filter(e => e.id !== id);
          this.successMessage = 'Emploi du temps supprimé avec succès!';
          setTimeout(() => this.successMessage = '', 3000);
        },
        (error) => {
          this.errorMessage = 'Erreur lors de la suppression: ' + error.message;
        }
      );
    }
  }

  // Soumettre le formulaire (création ou modification)
  onSubmit(): void {
    if (this.isEditing) {
      this.updateEmploiTemps();
    } else {
      this.createEmploiTemps();
    }
  }

  // Réinitialiser le formulaire
  resetForm(): void {
    this.selectedEmploi = {
      jour: '',
      heureDebut: '',
      heureFin: '',
      utilisateurId: undefined,
      matiereId: undefined,
      groupeId: undefined
    };
    this.isEditing = false;
    this.errorMessage = '';
  }

  // Vérifier si les heures sont valides (début < fin)
  isHeureValide(): boolean {
    if (!this.selectedEmploi.heureDebut || !this.selectedEmploi.heureFin) {
      return true;
    }
    return this.selectedEmploi.heureDebut < this.selectedEmploi.heureFin;
  }
}