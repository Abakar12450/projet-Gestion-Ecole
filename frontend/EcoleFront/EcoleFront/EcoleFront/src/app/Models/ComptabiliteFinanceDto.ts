export interface ComptabiliteFinanceDto {
  id: number;
  nom: string;
  description: string;
  type: string;
  domaine: string;
  duree: number;
  imageUrl: string;
  isActive: boolean;
}