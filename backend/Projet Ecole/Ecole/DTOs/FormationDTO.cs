using System.ComponentModel.DataAnnotations;

namespace Ecole.DTOs
{
    public class FormationDTO
    {
        public int Id { get; set; }
        public string Nom { get; set; }
        public string Description { get; set; }
        public string TypeFormation { get; set; }
    }
}