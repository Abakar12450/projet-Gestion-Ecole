export interface EmploiTemps {
  id: number;  // Rendre id optionnel avec le signe ?
  jour: string;
  heureDebut: string;
  heureFin: string;
  utilisateurId: number;
  matiereId: number;
  groupeId: number;
  utilisateurNom : string;
  matiereNom: string;
  groupeNom: string;
}