using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ecole.Models
{
    public class Disponibilite
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)] //Le systeme SGBD géneur automatiquement la clé primaire
        public int Id { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime DateFin { get; set; }
        public string Statut { get; set; } // "Disponible", "Occupé", etc.

        // Relations
        public string UtilisateurId { get; set; }
        public Utilisateur Utilisateur { get; set; }
    }
}