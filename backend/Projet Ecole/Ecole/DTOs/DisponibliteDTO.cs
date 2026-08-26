using System;

namespace Ecole.DTOs
{
    public class DisponibiliteDTO
    {
        public int Id { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime DateFin { get; set; }
        public string Statut { get; set; } // "Disponible", "Occupé", etc.
        public string UtilisateurId { get; set; }
    }
}
