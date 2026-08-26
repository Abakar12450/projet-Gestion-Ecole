using Ecole.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;


namespace Ecole.Models
{
    public class EmploiTemps
    {
        public int Id { get; set; }
        public int GroupeId { get; set; }
        public int MatiereId { get; set; }
        public string UtilisateurId { get; set; } // Type string pour correspondre à IdentityUser
        public string UtilisateurNom { get; set; }
        public TimeSpan HeureDebut { get; set; }
        public TimeSpan HeureFin { get; set; }
        public string Jour { get; set; }

        // Navigation properties
        public virtual Groupe Groupe { get; set; }
        public virtual Matiere Matiere { get; set; }
        public virtual Enseignant Enseignant { get; set; }
        public virtual Utilisateur Utilisateurs { get; set; }
    }
}