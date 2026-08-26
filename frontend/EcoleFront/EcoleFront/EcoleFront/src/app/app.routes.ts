import { Routes } from '@angular/router';

import { Accueil } from './shared/accueil/accueil';

import { ListeUtilisateur } from './composants/GestionUtilisateur/liste-utilisateur/liste-utilisateur';

import { EmploiTempsComponent } from './composants/GestionEmploiDuTemps/emploi-temps/emploi-temps';
import { CalendrierComponent } from './composants/GestionCalendrier/listecalendrier/listecalendrier';
import { Listedisponibilite } from './composants/GestionDisponibilite/listedisponibilite/listedisponibilite';

import { ListeMatiereComponent } from './composants/GestionMatiere/liste-matiere/liste-matiere';
import { ListeGroupeComponent } from './composants/GestionGroupe/liste-groupe/liste-groupe';
import { ListeSpecialiteComponent } from './composants/GestionSpecialite/liste-specialite/liste-specialite';

import { ListeEtudiantComponent } from './composants/GestionEtudiant/liste-etudiant/liste-etudiant';




import { ListeComptaFinances } from './composants/GestionComptabilite/liste-compta-finances/liste-compta-finances';
import { ListeInfo } from './composants/GestionInfoGestion/liste-info/liste-info';
import { VieUniversitaire } from './composants/GestionVieUniversitaire/vie-universitaire/vie-universitaire';
import { Inscription } from './composants/GestionInscription/inscription/inscription';
import { Marketing } from './composants/GestionMarketing/marketing/marketing';
import { LicenceGL } from './composants/GestionLienceGLSI/licence-gl/licence-gl';
import { LicenceRI } from './composants/GestionLicenceIRSI/licence-ri/licence-ri';
import { LicenceBI } from './composants/GestionLicenceBI/licence-bi/licence-bi';
import { MasterBD } from './composants/GestionMasterPBD/master-bd/master-bd';
import { MasterGL } from './composants/GestionMasterGL/master-gl/master-gl';
import { MasterSSIR } from './composants/GestionMasterSSIR/master-ssir/master-ssir';
import { LicenceComptabilite } from './composants/GestionLicenceComptabilite/licence-comptabilite/licence-comptabilite';
import { LicenceMarketing } from './composants/GestionLicenceMarketing/licence-marketing/licence-marketing';
import { LicenceFinance } from './composants/GestionLicenceFinance/licence-finance/licence-finance';
import { MasterComptabilite } from './composants/GestionMasterComptabilite/master-comptabilite/master-comptabilite';
import { MarketingDigital } from './composants/GestionMasterMarketingDigital/marketing-digital/marketing-digital';
import { ManagementProjets } from './composants/GestionMasterManagementProjets/management-projets/management-projets';
import { AdmissionInter } from './composants/GestionAdmissionInter/admission-inter/admission-inter';
import { ProfilComponent } from './composants/GestionProfil/liste-profil/liste-profil';
import { AuthGuard } from './Services/Auth.guard';
import { AuthentificaComponent } from './composants/GestionAuthentification/authentifica/authentifica';
import { ListeProfesseurComponent } from './composants/GestionProfesseur/liste-professeur/liste-professeur';






export const routes: Routes = [
    { path: '', redirectTo: 'accueil', pathMatch: 'full' },
    { path: 'accueil', component: Accueil },
     { path: 'liste-profil', component: ProfilComponent },
   
    { path: 'emploi-du-temps', component: EmploiTempsComponent },
    { path: 'listedisponibilite', component: Listedisponibilite },
    { path: 'listegroupe', component: ListeGroupeComponent },
    { path: 'listematiere', component: ListeMatiereComponent },
    { path: 'listespecialite', component: ListeSpecialiteComponent },
    { path: 'listeCalendrier', component: CalendrierComponent },
    { path: 'authentifica', component: AuthentificaComponent },
    { path: 'listeUtilisateur', component: ListeUtilisateur },
    { path: 'liste-etudiant', component: ListeEtudiantComponent },
    { path: 'liste-professeur', component: ListeProfesseurComponent },
    { path: 'profil', component: ProfilComponent, canActivate: [AuthGuard] },


    { path: 'liste-compta-finances', component: ListeComptaFinances},
    { path: 'liste-info', component: ListeInfo},
    { path: 'vie-universitaire', component: VieUniversitaire},
    { path: 'inscription', component: Inscription},
    { path: 'marketing', component: Marketing},
    { path: 'licence-gl', component: LicenceGL},
    { path: 'licence-ri', component: LicenceRI},
    { path: 'licence-bi', component: LicenceBI},
    { path: 'master-bd', component: MasterBD},
    { path: 'master-gl', component: MasterGL},
    { path: 'master-ssir', component: MasterSSIR},
    { path: 'licence-comptabilite', component: LicenceComptabilite},
    { path: 'licence-marketing', component: LicenceMarketing},
    { path: 'licence-finance', component: LicenceFinance},
    { path: 'master-comptabilite', component: MasterComptabilite},
    { path: 'marketing-digital', component: MarketingDigital},
    { path: 'management-projets', component: ManagementProjets},
    { path: 'admission-inter', component: AdmissionInter},
];