export interface LoginDTO {
  email: string;
  motDePasse: string;
}

export interface RegisterDTO {
  email: string;
  motDePasse: string;
  nom: string;
  prenom: string;
  experience?: string;
  adresse: string;
  specialite?: string;
  role: string;
  file?: File | null;
}

export interface AuthResponseDTO {
  user: CurrentUser | null;
  id: string;
  email: string;
  nom: string;
  prenom: string;
  role: string;
  logoFilePath: string;
  dateInscription: string;
}

export interface CurrentUser {
  photoUrl: string;
  id: string;
  email: string;
  nom: string;
  prenom: string;
  role: string;
  logoFilePath: string;
  dateInscription: string;
}