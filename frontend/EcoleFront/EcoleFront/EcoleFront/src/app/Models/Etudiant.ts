interface Cours {
  id: number;
  nom: string;
  professeur: string;
  horaire: string;
  salle: string;
  note: number | null;
  statut: string;
}

interface Note {
  cours: string;
  note: number;
  coefficient: number;
  date: string;
  appreciation: string;
}

interface EmploiDuTemps {
  jour: string;
  creneaux: {
    heure: string;
    cours: string;
    professeur: string;
    salle: string;
  }[];
  }
