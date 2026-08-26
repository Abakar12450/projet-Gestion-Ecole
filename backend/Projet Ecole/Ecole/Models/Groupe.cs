using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ecole.Models
{

    public class Groupe
    {
        public int Id { get; set; }
        public string Nom { get; set; }
        public int FormationId { get; set; }
        public int Capacite { get; set; }

        // Navigation properties
        public virtual Formation Formation { get; set; }
        public virtual ICollection<EmploiTemps> EmploiTemps { get; set; }
        public virtual ICollection<Enseignant> Enseignants { get; set; }
    }
}