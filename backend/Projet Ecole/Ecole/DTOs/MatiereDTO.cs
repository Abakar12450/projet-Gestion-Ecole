// DTOs/MatiereDTO.cs
using System.ComponentModel.DataAnnotations;

namespace Ecole.DTOs
{
    public class MatiereDTO
    {
        public int Id { get; set; }
        public string Nom { get; set; }
        public string Code { get; set; }
        public int SpecialiteId { get; set; }
        public int SemestreId { get; set; }
    }
}