export interface Formation {
  id: number;
  nom: string;
  description?: string;
  type: string; // 'BTS', 'Licence', 'Master'
  domaine: string; // 'Informatique', 'Finance', 'Marketing', etc.
  duree: number;
  imageUrl?: string;
  isActive: boolean;
}

// Interfaces spécifiques pour chaque type de formation (optionnel)
export interface BTS extends Formation {
  // Propriétés spécifiques au BTS
}

export interface Licence extends Formation {
  mention?: string;
  parcours?: string;
}

export interface Master extends Formation {
  specialite?: string;
  isProfessionnel: boolean;
  prerequis?: string;
}