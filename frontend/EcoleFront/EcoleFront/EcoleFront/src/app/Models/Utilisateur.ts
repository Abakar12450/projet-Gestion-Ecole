export interface Utilisateur {
telephone: any;
dateNaissance: any;
photoProfil: any;
dateCreation: any;
role: any;
  statut: string;
  file: any;
  id: string;
  userName?: string;
  email?: string;
  emailConfirmed?: boolean;
  phoneNumber?: string;
  phoneNumberConfirmed?: boolean;
  twoFactorEnabled?: boolean;
  
  // Propriétés personnalisées
  nom: string;
  prenom: string;
  experience?: string;
  dateInscription: Date;
  adresse: string;
  fileName: string;
  logoFilePath: string;
  specialite: string;
}