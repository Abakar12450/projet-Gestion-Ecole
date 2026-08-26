import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComptabiliteFinanceService } from '../../../Services/ComptabiliteFinance.Service'; // Correction du nom du service
import { ComptabiliteFinanceDto } from '../../../Models/ComptabiliteFinanceDto'; // Correction du modèle

@Component({
  selector: 'app-liste-compta-finances',
  imports: [CommonModule],
  templateUrl: './liste-compta-finances.html',
  styleUrl: './liste-compta-finances.css'
})
export class ListeComptaFinances implements OnInit {
  formations: ComptabiliteFinanceDto[] = []; // Correction du type
  loading = true;
  error: string | null = null;

  constructor(private comptabiliteFinanceService: ComptabiliteFinanceService) {} // Correction du nom du service

  ngOnInit(): void {
    // Utilisation de la méthode getFormationsByDomaine pour récupérer les formations de comptabilité
    this.comptabiliteFinanceService.getFormationsByDomaine('Comptabilité').subscribe({
      next: (data) => {
        this.formations = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des formations';
        this.loading = false;
        console.error(err);
      }
    });
  }
}