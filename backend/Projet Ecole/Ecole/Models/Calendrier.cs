using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ecole.Models 
{
public class Calendrier
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)] //Le systeme SGBD géneur automatiquement la clé primaire
    public int Id { get; set; }
    public string Titre { get; set; }
    public DateTime DateDebut { get; set; }
    public DateTime DateFin { get; set; }
    public string Description { get; set; }

    // Relations
    public int? FormationId { get; set; }
    public Formation Formation { get; set; }

    public int? SpecialiteId { get; set; }
    public Specialite Specialite { get; set; }
 }
}