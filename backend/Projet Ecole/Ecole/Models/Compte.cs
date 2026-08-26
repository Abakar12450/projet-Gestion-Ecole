using System;

namespace Ecole.Models
{
    public class Compte
    {
        public string Id { get; set; }
        public string UtilisateurId { get; set; }
        public string NomUtilisateur { get; set; }
        public string MotDePasseHash { get; set; }
        public DateTime DateCreation { get; set; }
        public DateTime? DateDerniereConnexion { get; set; }
        public bool EstActif { get; set; }
        public string Role { get; set; }
        
        public virtual Utilisateur Utilisateur { get; set; }
    }
}