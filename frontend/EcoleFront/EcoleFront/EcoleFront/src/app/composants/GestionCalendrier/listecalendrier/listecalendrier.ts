import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Calendrier } from '../../../Models/Calendrier';
import { CalendrierService } from '../../../Services/Calendrier.Service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Import pour la modal Bootstrap
declare var bootstrap: any;

@Component({
  selector: 'app-calendrier',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './listecalendrier.html',
  styleUrls: ['./listecalendrier.css']
})
export class CalendrierComponent implements OnInit {
  calendriers: Calendrier[] = [];
  nouveauCalendrier: Partial<Calendrier> = {
    titre: '',
    dateDebut: new Date(), // Changé: Utiliser Date au lieu de string
    dateFin: new Date(),   // Changé: Utiliser Date au lieu de string
    description: ''
  };
  calendrierEnEdition: Calendrier | null = null;
  termeRecherche: string = '';
  editModal: any;

  @ViewChild('editModal') editModalRef!: ElementRef;

  constructor(private calendrierService: CalendrierService) { }

  ngOnInit(): void {
    this.chargerCalendriers();
  }

  ngAfterViewInit(): void {
    // Initialiser la modal Bootstrap
    if (this.editModalRef) {
      this.editModal = new bootstrap.Modal(this.editModalRef.nativeElement);
    }
  }

  chargerCalendriers(): void {
    this.calendrierService.obtenirTousLesCalendriers().subscribe({
      next: (data: Calendrier[]) => {
        // Convertir les strings de date en objets Date pour l'affichage
        this.calendriers = data.map(cal => ({
          ...cal,
          dateDebut: new Date(cal.dateDebut),
          dateFin: new Date(cal.dateFin)
        }));
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur lors du chargement des calendriers', error);
        alert('Erreur lors du chargement des événements');
      }
    });
  }

  ajouterCalendrier(): void {
    if (!this.nouveauCalendrier.titre?.trim()) {
      alert('Le titre est requis');
      return;
    }

    const calendrierAEnvoyer: any = {
      titre: this.nouveauCalendrier.titre || '',
      dateDebut: this.nouveauCalendrier.dateDebut ? (this.nouveauCalendrier.dateDebut as Date).toISOString() : new Date().toISOString(),
      dateFin: this.nouveauCalendrier.dateFin ? (this.nouveauCalendrier.dateFin as Date).toISOString() : new Date().toISOString(),
      description: this.nouveauCalendrier.description || ''
    };

    this.calendrierService.ajouterCalendrier(calendrierAEnvoyer).subscribe({
      next: (data: Calendrier) => {
        // Convertir les dates strings en objets Date
        const newCalendrier = {
          ...data,
          dateDebut: new Date(data.dateDebut),
          dateFin: new Date(data.dateFin)
        };
        this.calendriers.push(newCalendrier);
        this.nouveauCalendrier = {
          titre: '',
          dateDebut: new Date(), // Changé: Utiliser Date au lieu de string
          dateFin: new Date(),   // Changé: Utiliser Date au lieu de string
          description: ''
        };
        alert('Événement ajouté avec succès!');
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur lors de l\'ajout du calendrier', error);
        alert('Erreur lors de l\'ajout de l\'événement: ' + error.message);
      }
    });
  }

editerCalendrier(calendrier: Calendrier): void {
  this.calendrierEnEdition = { 
    ...calendrier,
    // Correction: Créer un nouvel objet avec les dates converties en strings temporairement
    dateDebut: this.formatDateForInput(calendrier.dateDebut) as unknown as Date,
    dateFin: this.formatDateForInput(calendrier.dateFin) as unknown as Date
  };
  if (this.editModal) {
    this.editModal.show();
  }
}

  mettreAJourCalendrier(): void {
    if (this.calendrierEnEdition) {
      // Convertir les strings du formulaire en Date avant envoi
      const dateDebut = new Date(this.calendrierEnEdition.dateDebut as unknown as string);
      const dateFin = new Date(this.calendrierEnEdition.dateFin as unknown as string);

      const calendrierAEnvoyer: any = {
        ...this.calendrierEnEdition,
        dateDebut: dateDebut.toISOString(),
        dateFin: dateFin.toISOString()
      };

      this.calendrierService.modifierCalendrier(this.calendrierEnEdition.id!, calendrierAEnvoyer).subscribe({
        next: (data: Calendrier) => {
          // Convertir les dates strings en objets Date
          const updatedCalendrier = {
            ...data,
            dateDebut: new Date(data.dateDebut),
            dateFin: new Date(data.dateFin)
          };
          
          const index = this.calendriers.findIndex(c => c.id === data.id);
          if (index !== -1) {
            this.calendriers[index] = updatedCalendrier;
          }
          if (this.editModal) {
            this.editModal.hide();
          }
          this.calendrierEnEdition = null;
          alert('Événement modifié avec succès!');
        },
        error: (error: HttpErrorResponse) => {
          console.error('Erreur lors de la modification du calendrier', error);
          alert('Erreur lors de la modification de l\'événement: ' + error.message);
        }
      });
    }
  }

  supprimerCalendrier(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      this.calendrierService.supprimerCalendrier(id).subscribe({
        next: () => {
          this.calendriers = this.calendriers.filter(c => c.id !== id);
          alert('Événement supprimé avec succès!');
        },
        error: (error: HttpErrorResponse) => {
          console.error('Erreur lors de la suppression du calendrier', error);
          alert('Erreur lors de la suppression de l\'événement: ' + error.message);
        }
      });
    }
  }

  rechercherParTitre(): void {
    if (this.termeRecherche.trim()) {
      this.calendrierService.rechercherParTitre(this.termeRecherche).subscribe({
        next: (data: Calendrier[]) => {
          // Convertir les strings de date en objets Date
          this.calendriers = data.map(cal => ({
            ...cal,
            dateDebut: new Date(cal.dateDebut),
            dateFin: new Date(cal.dateFin)
          }));
        },
        error: (error: HttpErrorResponse) => {
          console.error('Erreur lors de la recherche', error);
          alert('Erreur lors de la recherche: ' + error.message);
        }
      });
    } else {
      this.chargerCalendriers();
    }
  }

  // Méthode utilitaire pour formater la date pour l'input datetime-local
  private formatDateForInput(date: any): string {
    if (!date) return new Date().toISOString().slice(0, 16);
    
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toISOString().slice(0, 16);
  }

  // Méthode pour formater l'affichage des dates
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