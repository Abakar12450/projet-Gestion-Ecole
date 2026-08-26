using Microsoft.AspNetCore.Identity;


namespace Ecole.Models
{
    public class Utilisateur : IdentityUser
    {
        
        public string Nom { get; set; }
        public string Prenom { get; set; }
        public string? Experience { get; set; }
        public DateTime DateInscription { get; set; }
        public string Adresse { get; set; }
        public string FileName { get; set; }
        public string LogoFilePath { get; set; }
        public string Specialite { get; set; }
        public virtual Compte Compte { get; set; }

        // Relations
        public ICollection<Disponibilite> Disponibilites { get; set; }
        public ICollection<EmploiTemps> EmploisTemps { get; set; }
        
        
    }
}