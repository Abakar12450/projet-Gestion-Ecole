import { CommonModule, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Disponibilite } from '../../../Models/Disponibilite';
import { DisponibiliteService } from '../../../Services/Disponibilite.Service';


@Component({
  selector: 'app-listedisponibilite',
  imports: [NgIf, CommonModule, FormsModule, RouterModule],
  templateUrl: './listedisponibilite.html',
  styleUrl: './listedisponibilite.css'
})
export class Listedisponibilite implements OnInit {
  disponibilites: Disponibilite[] = [];
  nouvelleDisponibilite: Partial<Disponibilite> = {
    dateDebut: new Date(),
    dateFin: new Date(),
    statut: 'Disponible',
    utilisateurId:undefined
  };
  disponibiliteEnEdition: Disponibilite | null = null;
  termeRecherche: string = '';
  showModal: boolean = false;
errorMessage: any;

  constructor(private disponibiliteService: DisponibiliteService) { }

  ngOnInit(): void {
    this.chargerDisponibilites();
  }

  chargerDisponibilites(): void {
    this.disponibiliteService.obtenirToutesLesDisponibilites().subscribe({
      next: (data: Disponibilite[]) => {
        this.disponibilites = data.map(d => ({
          ...d,
          dateDebut: new Date(d.dateDebut),
          dateFin: new Date(d.dateFin)
        }));
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des disponibilités', error);
        alert('Erreur lors du chargement des disponibilités');
      }
    });
  }

  ajouterDisponibilite(): void {
    if (!this.nouvelleDisponibilite.statut?.trim() || !this.nouvelleDisponibilite.utilisateurNom) {
      alert('Le statut et l\'ID utilisateur sont requis');
      return;
    }

    const disponibiliteAEnvoyer: any = {
      statut: this.nouvelleDisponibilite.statut || '',
      utilisateurId: this.nouvelleDisponibilite.utilisateurNom || 0,
      dateDebut: this.nouvelleDisponibilite.dateDebut ? (this.nouvelleDisponibilite.dateDebut as Date).toISOString() : new Date().toISOString(),
      dateFin: this.nouvelleDisponibilite.dateFin ? (this.nouvelleDisponibilite.dateFin as Date).toISOString() : new Date().toISOString()
    };

    this.disponibiliteService.ajouterDisponibilite(disponibiliteAEnvoyer).subscribe({
      next: (data: Disponibilite) => {
        const newDisponibilite = {
          ...data,
          dateDebut: new Date(data.dateDebut),
          dateFin: new Date(data.dateFin)
        };
        this.disponibilites.push(newDisponibilite);
        this.nouvelleDisponibilite = {
          dateDebut: new Date(),
          dateFin: new Date(),
          statut: 'Disponible',
          utilisateurId: undefined
        };
        alert('Disponibilité ajoutée avec succès!');
      },
      error: (error: any) => {
        console.error('Erreur lors de l\'ajout de la disponibilité', error);
        alert('Erreur lors de l\'ajout de la disponibilité');
      }
    });
  }

  editerDisponibilite(disponibilite: Disponibilite): void {
    this.disponibiliteEnEdition = { 
      ...disponibilite,
      // Correction ici : garder les dates comme objets Date mais formater pour l'input
      dateDebut: disponibilite.dateDebut,
      dateFin: disponibilite.dateFin
    };
    this.showModal = true;
  }

  mettreAJourDisponibilite(): void {
    if (this.disponibiliteEnEdition) {
      const disponibiliteAEnvoyer: any = {
        ...this.disponibiliteEnEdition,
        dateDebut: new Date(this.disponibiliteEnEdition.dateDebut).toISOString(),
        dateFin: new Date(this.disponibiliteEnEdition.dateFin).toISOString()
      };

      this.disponibiliteService.modifierDisponibilite(this.disponibiliteEnEdition.id!, disponibiliteAEnvoyer).subscribe({
        next: (data: Disponibilite) => {
          const updatedDisponibilite = {
            ...data,
            dateDebut: new Date(data.dateDebut),
            dateFin: new Date(data.dateFin)
          };
          
          const index = this.disponibilites.findIndex(d => d.id === data.id);
          if (index !== -1) {
            this.disponibilites[index] = updatedDisponibilite;
          }
          this.showModal = false;
          this.disponibiliteEnEdition = null;
          alert('Disponibilité modifiée avec succès!');
        },
        error: (error: any) => {
          console.error('Erreur lors de la modification de la disponibilité', error);
          alert('Erreur lors de la modification de la disponibilité');
        }
      });
    }
  }

  supprimerDisponibilite(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette disponibilité ?')) {
      this.disponibiliteService.supprimerDisponibilite(id).subscribe({
        next: () => {
          this.disponibilites = this.disponibilites.filter(d => d.id !== id);
          alert('Disponibilité supprimée avec succès!');
        },
        error: (error: any) => {
          console.error('Erreur lors de la suppression de la disponibilité', error);
          alert('Erreur lors de la suppression de la disponibilité');
        }
      });
    }
  }

  rechercherParStatut(): void {
    if (this.termeRecherche.trim()) {
      this.disponibiliteService.rechercherParStatut(this.termeRecherche).subscribe({
        next: (data: Disponibilite[]) => {
          this.disponibilites = data.map(d => ({
            ...d,
            dateDebut: new Date(d.dateDebut),
            dateFin: new Date(d.dateFin)
          }));
        },
        error: (error: any) => {
          console.error('Erreur lors de la recherche', error);
          alert('Erreur lors de la recherche');
        }
      });
    } else {
      this.chargerDisponibilites();
    }
  }

  annulerEdition(): void {
    this.showModal = false;
    this.disponibiliteEnEdition = null;
  }

  public formatDateForInput(date: any): string {
    if (!date) return new Date().toISOString().slice(0, 16);
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toISOString().slice(0, 16);
  }

  formatDisplayDate(date: any): string {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}