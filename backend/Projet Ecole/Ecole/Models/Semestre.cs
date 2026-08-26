using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ecole.Models
{
    public class Semestre
    {
        public Semestre()
        {
            Matieres = new HashSet<Matiere>();
        }

        [Key]
        public int Id { get; set; }

        [Required]
        public string Nom { get; set; }

        public int FormationId { get; set; }

        // Navigation properties
        [ForeignKey("FormationId")]
        public virtual Formation Formation { get; set; }
        public virtual ICollection<Matiere> Matieres { get; set; }
    }
}