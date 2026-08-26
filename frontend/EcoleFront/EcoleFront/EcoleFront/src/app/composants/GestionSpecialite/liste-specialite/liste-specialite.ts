import { Component, OnInit } from '@angular/core';
import { SpecialiteService } from '../../../Services/Specialite.Service';
import { Specialite } from '../../../Models/Specialite';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-liste-specialite',
   imports: [FormsModule, NgIf, NgFor, ReactiveFormsModule, HttpClientModule],
  templateUrl: './liste-specialite.html',
  styleUrls: ['./liste-specialite.css']
})
export class ListeSpecialiteComponent implements OnInit {
  specialites: Specialite[] = [];
  specialite: Specialite = {
    id: 0,
    nom: '',
    description: '',
    formationId: 0
  };
  isEditing = false;
  searchTerm = '';
  showForm = false;

  constructor(private specialiteService: SpecialiteService) { }

  ngOnInit(): void {
    this.chargerSpecialites();
  }

  chargerSpecialites(): void {
    this.specialiteService.obtenirToutesLesSpecialites().subscribe({
      next: (data) => this.specialites = data,
      error: (err) => console.error('Erreur lors du chargement:', err)
    });
  }

  rechercherSpecialites(): void {
    if (this.searchTerm.trim()) {
      this.specialiteService.rechercherSpecialiteParNom(this.searchTerm).subscribe({
        next: (data) => this.specialites = data,
        error: (err) => console.error('Erreur lors de la recherche:', err)
      });
    } else {
      this.chargerSpecialites();
    }
  }

  onSubmit(form: NgForm): void {
    if (form.valid) {
      if (this.isEditing) {
        this.specialiteService.modifierSpecialite(this.specialite.id, this.specialite).subscribe({
          next: () => {
            this.chargerSpecialites();
            this.resetForm();
            this.showForm = false;
          },
          error: (err) => console.error('Erreur lors de la modification:', err)
        });
      } else {
        this.specialiteService.ajouterSpecialite(this.specialite).subscribe({
          next: () => {
            this.chargerSpecialites();
            this.resetForm();
            this.showForm = false;
          },
          error: (err) => console.error('Erreur lors de l\'ajout:', err)
        });
      }
    }
  }

  modifierSpecialite(specialite: Specialite): void {
    this.specialite = { ...specialite };
    this.isEditing = true;
    this.showForm = true;
  }

  supprimerSpecialite(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette spécialité ?')) {
      this.specialiteService.supprimerSpecialite(id).subscribe({
        next: () => this.chargerSpecialites(),
        error: (err) => console.error('Erreur lors de la suppression:', err)
      });
    }
  }

  resetForm(): void {
    this.specialite = {
      id: 0,
      nom: '',
      description: '',
      formationId: 0
    };
    this.isEditing = false;
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }
}