namespace Ecole.Models
{
    public class Etudiant : Utilisateur
    {
        public new string Département { get; set; }

        public string Filière { get; set; }

        // Utilisation du mot-clé new pour masquer les propriétés héritées
        public new virtual ICollection<Groupe> GroupesEnseignes { get; set; }
        public new virtual ICollection<Specialite> Specialites { get; set; }
        public new virtual ICollection<Matiere> MatieresEnseignees { get; set; }
        public virtual ICollection<EmploiTemps> EmploiTemps { get; set; }
    }
}
