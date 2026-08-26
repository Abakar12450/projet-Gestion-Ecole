using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ecole.Models
{
    public class Formation
    {
        public int Id { get; set; }
        public string Nom { get; set; }
        public string Description { get; set; }
        public string TypeFormation { get; set; }

        // Navigation properties
        public virtual ICollection<Groupe> Groupes { get; set; }
        public virtual ICollection<Semestre> Semestres { get; set; }
    }

}