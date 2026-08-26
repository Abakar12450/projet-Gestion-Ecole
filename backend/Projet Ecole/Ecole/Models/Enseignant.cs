using Ecole.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class Enseignant : Utilisateur
{
    public string Grade { get; set; }

    // Utilisation du mot-clé new pour masquer les propriétés héritées
    public new virtual ICollection<Groupe> GroupesEnseignes { get; set; }
    public new virtual ICollection<Matiere> MatieresEnseignees { get; set; }
    public virtual ICollection<EmploiTemps> EmploiTemps { get; set; }
}