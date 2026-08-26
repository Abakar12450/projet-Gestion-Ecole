using Microsoft.AspNetCore.Http;
using System;

namespace Ecole.DTOs
{
    public class UtilisateurDTO
    {
        public string Id { get; set; }
        public string Email { get; set; }
        public string Nom { get; set; }
        public string Prenom { get; set; }
        public string? Experience { get; set; }
        public DateTime DateInscription { get; set; }
        public string Adresse { get; set; }
        public string FileName { get; set; }
        public string LogoFilePath { get; set; }
        public IFormFile File { get; set; }
        public string Specialite { get; set; }
        public string Role { get; set; }
        public string MotDePasse { get; set; }
    }
}