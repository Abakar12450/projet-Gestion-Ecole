// liste-utilisateur.component.ts
import { NgFor, NgIf } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Utilisateur } from '../../../Models/Utilisateur';
import { UtilisateurService } from '../../../Services/Utilisateur.Service';

@Component({
  selector: 'app-liste-utilisateur',
  standalone: true,
  imports: [FormsModule, NgIf, NgFor, ReactiveFormsModule, HttpClientModule],
  templateUrl: './liste-utilisateur.html',
  styleUrl: './liste-utilisateur.css'
})
export class ListeUtilisateur implements OnInit {
  utilisateurs: Utilisateur[] = [];
  utilisateursFiltres: Utilisateur[] = [];
  utilisateurSelectionne: Utilisateur | null = null;
  nomRecherche: string = '';
pathimage = "https://localhost:7207/uploads/profiles/"
  constructor(private utilisateurService: UtilisateurService) { }

  ngOnInit(): void {
    this.chargerUtilisateurs();
  }

  chargerUtilisateurs(): void {
    this.utilisateurService.obtenirTousLesUtilisateurs().subscribe((data) => {
      this.utilisateurs = data;
      this.utilisateursFiltres = data;
      console.log('Liste des utilisateurs chargée', data);
    }, (err) => {
      console.error('Erreur lors du chargement des utilisateurs', err);
    });
  }

  filtrerUtilisateurs(): void {
    if (!this.nomRecherche.trim()) {
      this.utilisateursFiltres = this.utilisateurs;
    } else {
      const termeRecherche = this.nomRecherche.toLowerCase();
      this.utilisateursFiltres = this.utilisateurs.filter(utilisateur => 
        utilisateur.nom.toLowerCase().includes(termeRecherche) || 
        utilisateur.prenom.toLowerCase().includes(termeRecherche)
      );
    }
  }

  rechercherUtilisateur(): void {
    if (this.nomRecherche.trim() === '') {
      this.chargerUtilisateurs();
    } else {
      this.utilisateurService.rechercherUtilisateurParNom(this.nomRecherche).subscribe((data) => {
        this.utilisateurs = data;
        this.utilisateursFiltres = data;
        console.log('Utilisateurs trouvés', data);
      }, (err) => {
        console.error('Erreur lors de la recherche par nom', err);
      });
    }
  }

  supprimerUtilisateur(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.utilisateurService.supprimerUtilisateur(id).subscribe(() => {
        console.log('Utilisateur supprimé');
        this.chargerUtilisateurs();
      }, (err) => {
        console.error('Erreur lors de la suppression de l\'utilisateur', err);
      });
    }
  }

  selectionnerUtilisateur(utilisateur: Utilisateur): void {
    this.utilisateurSelectionne = { ...utilisateur };
  }

  modifierUtilisateur(): void {
    if (this.utilisateurSelectionne && this.utilisateurSelectionne.id) {
      this.utilisateurService.modifierUtilisateur(this.utilisateurSelectionne.id, this.utilisateurSelectionne).subscribe(() => {
        console.log('Utilisateur modifié');
        this.utilisateurSelectionne = null;
        this.chargerUtilisateurs();
      }, (err) => {
        console.error('Erreur lors de la modification de l\'utilisateur', err);
      });
    }
  }

  annulerModification(): void {
    this.utilisateurSelectionne = null;
  }
}