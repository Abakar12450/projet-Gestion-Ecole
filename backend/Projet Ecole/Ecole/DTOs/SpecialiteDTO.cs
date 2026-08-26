using Ecole.Models;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace Ecole.DTOs
{
    public class SpecialiteDTO
    {
        public int Id { get; set; }
        public string Nom { get; set; }
        public string Description { get; set; }
        public int FormationId { get; set; } // Add this line
    }

}
