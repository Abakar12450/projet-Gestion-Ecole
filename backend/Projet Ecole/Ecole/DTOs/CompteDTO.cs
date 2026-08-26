using System.ComponentModel.DataAnnotations;

namespace Ecole.DTOs
{
    public class LoginDTO
    {
        [Required(ErrorMessage = "L'email est requis")]
        [EmailAddress(ErrorMessage = "Format d'email invalide")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Le mot de passe est requis")]
        public string MotDePasse { get; set; }
    }

    public class RegisterDTO
    {
        [Required(ErrorMessage = "L'email est requis")]
        [EmailAddress(ErrorMessage = "Format d'email invalide")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Le mot de passe est requis")]
        [MinLength(6, ErrorMessage = "Le mot de passe doit contenir au moins 6 caractères")]
        public string MotDePasse { get; set; }

        [Required(ErrorMessage = "Le nom est requis")]
        public string Nom { get; set; }

        [Required(ErrorMessage = "Le prénom est requis")]
        public string Prenom { get; set; }

        public string? Experience { get; set; }

        [Required(ErrorMessage = "L'adresse est requise")]
        public string Adresse { get; set; }

        public string Specialite { get; set; }

        [Required(ErrorMessage = "Le rôle est requis")]
        public string Role { get; set; }

        public IFormFile File { get; set; }
    }

    public class AuthResponseDTO
    {
        public string Id { get; set; }
        public string Email { get; set; }
        public string Nom { get; set; }
        public string Prenom { get; set; }
        public string Role { get; set; }
        public string LogoFilePath { get; set; }
        public DateTime DateInscription { get; set; }
    }
}