// matiere.dto.ts
export interface Matiere {
  id: number;
  
  nom: string; // Required - équivalent à [Required]
  
  description?: string; // Optionnel car pas de Required dans le C#
  
  chargeHoraire: number;
  
  specialiteId: number; // Required - équivalent à [Required]
  
  specialiteNom?: string; // Optionnel (avec le ?) car marqué comme nullable dans le commentaire
}