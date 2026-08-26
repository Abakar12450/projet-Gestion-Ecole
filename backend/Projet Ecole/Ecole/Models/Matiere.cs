using Ecole.Models;
using System.ComponentModel.DataAnnotations.Schema;

public class Matiere
{
    public int Id { get; set; }
    public string Nom { get; set; }
    public string Code { get; set; }
    public int SpecialiteId { get; set; }
    public int SemestreId { get; set; }

    // Navigation properties
    public virtual Specialite Specialite { get; set; }
    public virtual Semestre Semestre { get; set; }
    public virtual ICollection<EmploiTemps> EmploiTemps { get; set; }
    public virtual ICollection<Enseignant> Enseignants { get; set; }
}