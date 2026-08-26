export interface Disponibilite {
  id: number;
  dateDebut: Date;
  dateFin: Date;
  statut: string; // "Disponible", "Occupé", etc.
  utilisateurId:string;
  utilisateurNom: string;
  
}