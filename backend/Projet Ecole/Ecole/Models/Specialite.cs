using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ecole.Models
{
    public class Specialite
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)] //Le systeme SGBD géneur automatiquement la clé primaire
        public int Id { get; set; }
        public string Nom { get; set; }
        public string Description { get; set; }

        // Relations
        public int FormationId { get; set; }
        public Formation Formation { get; set; }

        public ICollection<Matiere> Matieres { get; set; }
        public ICollection<Calendrier> Calendriers { get; set; }
    }
}